import { after, NextRequest, NextResponse } from "next/server";
import { getClientIp, isRateLimited } from "@/lib/rateLimit";
import { verifyToken } from "@/lib/newsletter/token";
import { postToPortal } from "@/lib/portalBridge";
import { Resend, newsletterConfig, subscribeContact } from "@/lib/newsletter/server";

export const runtime = "nodejs";

/** Passo 2: la pagina di conferma invia il token (POST, così gli scanner dei link nelle email non iscrivono nessuno). */
export async function POST(request: NextRequest) {
  if (isRateLimited(`nl-confirm:${getClientIp(request)}`, 10, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }
  let token = "";
  try {
    token = String((await request.json()).token ?? "");
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  const cfg = newsletterConfig();
  if (!cfg.configured) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const payload = verifyToken(token, cfg.secret, "confirm");
  if (!payload) return NextResponse.json({ ok: false, error: "invalid_token" }, { status: 400 });

  try {
    const ok = await subscribeContact(new Resend(cfg.apiKey), payload.e, cfg.segmentId);
    if (!ok) return NextResponse.json({ ok: false, error: "subscribe_failed" }, { status: 502 });
  } catch (err) {
    console.error("[newsletter] conferma fallita", err);
    return NextResponse.json({ ok: false, error: "subscribe_failed" }, { status: 502 });
  }
  // Copia nel portale (portal.core829.net → Sito → Iscritti). Non blocca né rompe la conferma se il portale non risponde.
  after(() => postToPortal("/site/newsletter", { action: "subscribe", email: payload.e, locale: payload.l, source: payload.s }));
  return NextResponse.json({ ok: true });
}
