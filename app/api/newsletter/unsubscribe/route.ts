import { after, NextRequest, NextResponse } from "next/server";
import { getClientIp, isRateLimited } from "@/lib/rateLimit";
import { verifyToken } from "@/lib/newsletter/token";
import { postToPortal } from "@/lib/portalBridge";
import { Resend, newsletterConfig, unsubscribeContact } from "@/lib/newsletter/server";

export const runtime = "nodejs";

/**
 * Disiscrizione. Accetta il token nel corpo JSON (pagina di disiscrizione) oppure in `?t=` (one-click, RFC 8058:
 * `List-Unsubscribe-Post: List-Unsubscribe=One-Click`). Il link di disiscrizione non scade.
 */
export async function POST(request: NextRequest) {
  if (isRateLimited(`nl-unsub:${getClientIp(request)}`, 10, 60_000)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }
  let token = request.nextUrl.searchParams.get("t") ?? "";
  if (!token) {
    try {
      token = String((await request.json()).token ?? "");
    } catch {
      return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
    }
  }
  const cfg = newsletterConfig();
  if (!cfg.configured) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const payload = verifyToken(token, cfg.secret, "unsubscribe");
  if (!payload) return NextResponse.json({ ok: false, error: "invalid_token" }, { status: 400 });

  try {
    const ok = await unsubscribeContact(new Resend(cfg.apiKey), payload.e);
    if (!ok) return NextResponse.json({ ok: false, error: "unsubscribe_failed" }, { status: 502 });
  } catch (err) {
    console.error("[newsletter] disiscrizione fallita", err);
    return NextResponse.json({ ok: false, error: "unsubscribe_failed" }, { status: 502 });
  }
  after(() => postToPortal("/site/newsletter", { action: "unsubscribe", email: payload.e }));
  return NextResponse.json({ ok: true });
}
