import { SITE_URL } from "@/lib/seo";

/** Testi dell'email di conferma (double opt-in). Lingue senza testo dedicato usano l'inglese. */
const COPY: Record<string, { subject: string; title: string; body: string; button: string; ignore: string; why: string }> = {
  it: {
    subject: "Conferma la tua iscrizione alla newsletter di CORE829",
    title: "Conferma la tua iscrizione",
    body: "Hai chiesto di ricevere la newsletter di CORE829: articoli su design, software e crescita digitale, senza spam. Per attivarla conferma il tuo indirizzo email.",
    button: "Conferma iscrizione",
    ignore: "Se non sei stato tu, ignora questa email: senza conferma non ti scriveremo.",
    why: "Il link è valido 7 giorni. Titolare del trattamento: CORE829 SRL. Puoi disiscriverti in qualsiasi momento.",
  },
  en: {
    subject: "Confirm your subscription to the CORE829 newsletter",
    title: "Confirm your subscription",
    body: "You asked to receive the CORE829 newsletter: articles on design, software and digital growth, no spam. To activate it, please confirm your email address.",
    button: "Confirm subscription",
    ignore: "If this wasn't you, ignore this email: without confirmation we will not write to you.",
    why: "The link is valid for 7 days. Data controller: CORE829 SRL. You can unsubscribe at any time.",
  },
};

export function pickCopy(locale: string) {
  return COPY[locale] ?? COPY.en;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function confirmUrl(locale: string, token: string): string {
  return `${SITE_URL}/${locale}/newsletter/conferma?t=${encodeURIComponent(token)}`;
}

export function unsubscribeUrl(locale: string, token: string): string {
  return `${SITE_URL}/${locale}/newsletter/disiscriviti?t=${encodeURIComponent(token)}`;
}

/** Email di conferma: HTML (tutto l'input utente è escapato) e testo semplice. */
export function buildConfirmEmail(locale: string, url: string) {
  const c = pickCopy(locale);
  const safe = escapeHtml(url);
  const html = `<!doctype html><html><body style="margin:0;background:#f8f8f8;padding:32px 16px;font-family:'Saans Text',Saans,Inter,Arial,Helvetica,sans-serif;color:#141416">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e2e2e4;border-radius:24px">
<tr><td style="padding:40px 36px">
<p style="margin:0 0 24px;font:600 12px/1 'JetBrains Mono',monospace;letter-spacing:.18em;text-transform:uppercase;color:#d31b37">CORE829</p>
<h1 style="margin:0 0 16px;font-size:26px;line-height:1.2;font-weight:600">${escapeHtml(c.title)}</h1>
<p style="margin:0 0 28px;font-size:16px;line-height:1.6;color:#58585d">${escapeHtml(c.body)}</p>
<p style="margin:0 0 28px"><a href="${safe}" style="display:inline-block;background:#ff2743;color:#141416;text-decoration:none;font-weight:600;font-size:15px;padding:14px 28px;border-radius:999px">${escapeHtml(c.button)}</a></p>
<p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#58585d">${escapeHtml(c.ignore)}</p>
<p style="margin:0;font-size:12px;line-height:1.6;color:#8a8a90">${escapeHtml(c.why)}</p>
</td></tr></table></td></tr></table></body></html>`;
  const text = `${c.title}\n\n${c.body}\n\n${c.button}: ${url}\n\n${c.ignore}\n${c.why}\n`;
  return { subject: c.subject, html, text };
}
