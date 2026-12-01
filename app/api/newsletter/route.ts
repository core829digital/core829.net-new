import { NextRequest, NextResponse } from "next/server";
import { locales } from "@/i18n/routing";
import { getClientIp, isRateLimited } from "@/lib/rateLimit";
import { createToken } from "@/lib/newsletter/token";
import { buildConfirmEmail, confirmUrl } from "@/lib/newsletter/email";
import { EMAIL_RE, MAX_EMAIL_LEN, Resend, newsletterConfig, normalizeEmail, validLocale } from "@/lib/newsletter/server";

export const runtime = "nodejs";

const CONFIRM_TTL_SECONDS = 7 * 24 * 3600;

/**
 * Iscrizione alla newsletter, passo 1 (double opt-in): non si salva nulla finché l'indirizzo non è confermato.
 * Si invia un'email con un link firmato; solo il clic di conferma crea il contatto. Risposta sempre uguale
 * (ok) per non rivelare se un indirizzo è già iscritto.
 */
export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (isRateLimited(`nl:${ip}`, 5, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: { email?: unknown; consent?: unknown; website?: unknown; locale?: unknown; source?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: i bot compilano il campo nascosto; si risponde "ok" senza fare nulla.
  if (body.website) return NextResponse.json({ ok: true });

  const email = normalizeEmail(body.email);
  if (!email || email.length > MAX_EMAIL_LEN || !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ ok: false, error: "consent_required" }, { status: 400 });
  }
  // Limite per indirizzo: evita di usare il form per inondare di email la casella di qualcuno.
  if (isRateLimited(`nl-email:${email}`, 3, 3600_000)) {
    return NextResponse.json({ ok: true });
  }

  const cfg = newsletterConfig();
  if (!cfg.configured) {
    console.error("[newsletter] RESEND_API_KEY non configurata");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const locale = validLocale(body.locale, locales);
  const source = typeof body.source === "string" && /^[a-z0-9:_-]{1,60}$/i.test(body.source) ? body.source : undefined;
  const token = createToken({ e: email, a: "confirm", l: locale, ...(source ? { s: source } : {}), ttlSeconds: CONFIRM_TTL_SECONDS }, cfg.secret);
  const { subject, html, text } = buildConfirmEmail(locale, confirmUrl(locale, token));

  try {
    const resend = new Resend(cfg.apiKey);
    const { error } = await resend.emails.send({ from: cfg.from, to: email, subject, html, text });
    if (error) {
      console.error("[newsletter] invio conferma fallito", error);
      return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[newsletter] errore inatteso", err);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
