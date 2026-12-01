import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Token firmati (HMAC-SHA256) per la conferma e la disiscrizione della newsletter.
 * Nessun database: l'indirizzo, l'azione, la lingua e la scadenza stanno nel token; la firma ne impedisce la
 * falsificazione. La conferma scade (7 giorni); il link di disiscrizione non scade mai (deve sempre funzionare).
 */
export type NewsletterAction = "confirm" | "unsubscribe";

export interface NewsletterTokenPayload {
  /** Indirizzo email in minuscolo. */
  e: string;
  /** Azione consentita dal token. */
  a: NewsletterAction;
  /** Lingua della pagina da cui è partita la richiesta. */
  l: string;
  /** Provenienza dell'iscrizione (pagina o blocco), solo lettere/numeri/:_-. Facoltativa. */
  s?: string;
  /** Scadenza (secondi Unix); 0 = nessuna scadenza. */
  x: number;
}

const b64 = (buf: Buffer) => buf.toString("base64url");

function sign(data: string, secret: string): string {
  return b64(createHmac("sha256", secret).update(data).digest());
}

export function createToken(
  payload: Omit<NewsletterTokenPayload, "x"> & { ttlSeconds?: number },
  secret: string,
  now = Date.now()
): string {
  const { ttlSeconds, ...rest } = payload;
  const body: NewsletterTokenPayload = { ...rest, x: ttlSeconds ? Math.floor(now / 1000) + ttlSeconds : 0 };
  const data = b64(Buffer.from(JSON.stringify(body)));
  return `${data}.${sign(data, secret)}`;
}

export function verifyToken(
  token: string,
  secret: string,
  expected: NewsletterAction,
  now = Date.now()
): NewsletterTokenPayload | null {
  if (typeof token !== "string" || token.length > 1024) return null;
  const [data, signature, extra] = token.split(".");
  if (!data || !signature || extra !== undefined) return null;
  const good = Buffer.from(sign(data, secret));
  const given = Buffer.from(signature);
  if (good.length !== given.length || !timingSafeEqual(good, given)) return null;
  try {
    const payload = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as NewsletterTokenPayload;
    if (payload.a !== expected || typeof payload.e !== "string" || typeof payload.l !== "string") return null;
    if (payload.x !== 0 && payload.x < Math.floor(now / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}
