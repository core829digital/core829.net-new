/**
 * Widget di prenotazione (bookings.core829.net): tutti i link passano da qui così
 * la pagina di prenotazione si apre nella lingua del sito (parametro ?lang=).
 */
const BASE = "https://bookings.core829.net";
const SLUG = "intro-call";

/**
 * Pagina di prenotazione a schermo intero (link e pulsanti).
 * `service` = chiave del servizio (es. "server"): bookings.core829.net lo preseleziona nel modulo.
 */
export function bookingUrl(locale: string, service?: string): string {
  const params = new URLSearchParams({ lang: locale });
  if (service) params.set("service", service);
  return `${BASE}/book/${SLUG}?${params.toString()}`;
}

/** Widget incorporato (iframe): colore d'accento del sito (Rosso Racing), font Inter, lingua del sito. */
export function bookingEmbedUrl(locale: string): string {
  const params = new URLSearchParams({
    accent: "#FF2743",
    font: "Inter",
    lang: locale,
  });
  return `${BASE}/embed/${SLUG}?${params.toString()}`;
}
