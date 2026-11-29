import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { LEAD_EMAIL } from "@/lib/constants";
import { getClientIp, isRateLimited } from "@/lib/rateLimit";
import { bridgeConfigured, postToPortal } from "@/lib/portalBridge";
import { categorizeLead, categoryNote } from "@/lib/leadCategory";
import { locales } from "@/i18n/routing";

export const runtime = "nodejs";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60_000;

interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  consent: boolean;
  /** Honeypot: campo invisibile per gli utenti, spesso compilato dai bot. */
  website?: string;
  locale?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LEN = {
  name: 200,
  email: 320,
  company: 200,
  service: 100,
  budget: 100,
  message: 5000,
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (isRateLimited(ip, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_MS)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: se compilato, si tratta quasi certamente di un bot.
  // Rispondiamo comunque "ok" per non rivelare la tecnica al bot.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();
  const company = (body.company ?? "").trim();
  const service = (body.service ?? "").trim();
  const budget = (body.budget ?? "").trim();

  if (!name || name.length > MAX_LEN.name) {
    return NextResponse.json({ ok: false, error: "invalid_name" }, { status: 400 });
  }
  if (!email || email.length > MAX_LEN.email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }
  if (!message || message.length > MAX_LEN.message) {
    return NextResponse.json({ ok: false, error: "invalid_message" }, { status: 400 });
  }
  if (company.length > MAX_LEN.company || service.length > MAX_LEN.service || budget.length > MAX_LEN.budget) {
    return NextResponse.json({ ok: false, error: "invalid_field" }, { status: 400 });
  }
  if (!body.consent) {
    return NextResponse.json({ ok: false, error: "consent_required" }, { status: 400 });
  }

  // Categoria di servizio: quella scelta nel modulo (chiave o nome, in qualunque lingua) oppure, se manca,
  // quella riconosciuta dalle parole chiave del messaggio. Nel portale arriva sempre lo stesso nome per servizio.
  const category = categorizeLead(service, message);
  const note = categoryNote(category);
  const fullMessage = (note ? `${note}\n\n${message}` : message).slice(0, MAX_LEN.message);
  const locale = typeof body.locale === "string" && (locales as readonly string[]).includes(body.locale) ? body.locale : undefined;

  // Copia nel backoffice del portale (firmata). Non blocca mai l'invio: se il portale non risponde, resta l'email.
  const storedInPortal = bridgeConfigured()
    ? await postToPortal("/site/contact", { name, email, company, service: category.label, budget, message: fullMessage, locale })
    : false;

  // Una sola email per richiesta: se il portale l'ha registrata, è il portale ad avvisare il team
  // (email con «Rispondi» al visitatore, Telegram, inoltro al CRM). L'email diretta qui sotto resta
  // la riserva quando il portale non risponde.
  if (storedInPortal) return NextResponse.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Configurazione mancante sul server (variabile d'ambiente RESEND_API_KEY non impostata su Vercel):
    // non e' un errore del visitatore ne' un guasto casuale. 503 = servizio non disponibile; il form propone
    // all'utente di scrivere via email, cosi' il contatto non va perso.
    // Se pero' la richiesta e' gia' nel backoffice del portale, il contatto non e' perso: si risponde ok.
    if (storedInPortal) return NextResponse.json({ ok: true });
    console.error("[contact] RESEND_API_KEY is not configured: set it in the hosting environment variables (Production)");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const resend = new Resend(apiKey);
  const from = process.env.CONTACT_FROM_EMAIL ?? "CORE829 Website <onboarding@resend.dev>";
  const to = process.env.CONTACT_TO_EMAIL ?? LEAD_EMAIL;

  const fields = [
    ["Nome", name],
    ["Email", email],
    ["Azienda", company || "—"],
    ["Servizio", category.label ? `${category.label}${category.source === "message" ? " (dal testo del messaggio)" : ""}` : "Non indicato"],
    ["Citati anche", category.others.join(", ") || "—"],
    ["Budget", budget || "—"],
    ["Lingua", locale ?? "—"],
  ];

  const html = `
    <table cellpadding="0" cellspacing="0" style="font-family:'Saans Text',Saans,Inter,Arial,Helvetica,sans-serif;font-size:14px;color:#141416">
      ${fields
        .map(
          ([label, value]) =>
            `<tr><td style="padding:4px 12px 4px 0;font-weight:600;vertical-align:top">${label}</td><td>${escapeHtml(value)}</td></tr>`
        )
        .join("")}
    </table>
    <p style="font-weight:600;margin-top:16px">Messaggio</p>
    <p style="white-space:pre-wrap">${escapeHtml(fullMessage)}</p>
  `;

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Nuova richiesta · ${category.label || "Servizio non indicato"} — ${name}`,
      html,
    });

    if (error) {
      console.error("[contact] Resend error", error);
      if (storedInPortal) return NextResponse.json({ ok: true });
      return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] Unexpected error", err);
    if (storedInPortal) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
