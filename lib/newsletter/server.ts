import { Resend } from "resend";

/** Configurazione server della newsletter (variabili d'ambiente). */
export function newsletterConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  // Il segreto dei token può essere dedicato; in mancanza si deriva dalla chiave Resend (già segreta lato server).
  const secret = process.env.NEWSLETTER_SECRET ?? apiKey ?? "";
  return {
    apiKey,
    secret,
    from:
      process.env.NEWSLETTER_FROM_EMAIL ??
      process.env.CONTACT_FROM_EMAIL ??
      "CORE829 <onboarding@resend.dev>",
    /** Segmento Resend (opzionale) in cui inserire gli iscritti confermati. */
    segmentId: process.env.RESEND_NEWSLETTER_SEGMENT_ID,
    configured: Boolean(apiKey && (process.env.NEWSLETTER_SECRET ?? apiKey)),
  };
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MAX_EMAIL_LEN = 320;

export function normalizeEmail(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function validLocale(value: unknown, locales: readonly string[]): string {
  return typeof value === "string" && locales.includes(value) ? value : "it";
}

/** Aggiunge (o riattiva) il contatto in Resend. Idempotente. */
export async function subscribeContact(resend: Resend, email: string, segmentId?: string): Promise<boolean> {
  const created = await resend.contacts.create({
    email,
    unsubscribed: false,
    ...(segmentId ? { segments: [{ id: segmentId }] } : {}),
  });
  if (!created.error) return true;
  // Già presente: lo si riattiva (potrebbe essersi disiscritto in passato).
  const updated = await resend.contacts.update({ email, unsubscribed: false });
  return !updated.error;
}

export async function unsubscribeContact(resend: Resend, email: string): Promise<boolean> {
  const updated = await resend.contacts.update({ email, unsubscribed: true });
  // Un indirizzo mai iscritto non è un errore per chi chiede di non ricevere nulla.
  return !updated.error || updated.error.name === "not_found";
}

export { Resend };
