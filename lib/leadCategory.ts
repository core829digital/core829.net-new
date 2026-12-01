/**
 * Categoria di servizio di una richiesta di contatto.
 *
 * Il modulo invia la chiave del servizio scelto (stabile in tutte le 24 lingue). Se il visitatore non sceglie
 * nulla, la categoria si ricava dal testo del messaggio con parole chiave in più lingue. Nel portale arriva
 * sempre lo stesso nome italiano per servizio, così le richieste si leggono e si filtrano allo stesso modo
 * da core829.net, da ecommerce.core829.net e da qualunque lingua.
 *
 * Nessuna dipendenza: si può usare lato server e nei test (node --experimental-strip-types).
 */

export type LeadCategoryKey =
  | "ecommerce"
  | "cybersecurity"
  | "server"
  | "automations"
  | "webdesign"
  | "webapp"
  | "desktop"
  | "seo"
  | "marketing"
  | "ai"
  | "events"
  | "custom";

type Category = {
  key: LeadCategoryKey;
  /** Nome con cui la richiesta arriva nel portale: lo stesso del modulo italiano e di bookings.core829.net. */
  label: string;
  /**
   * Parole chiave già senza accenti e in minuscolo. Corrispondono all'inizio di una parola
   * ("automazion" trova "automazione", "automazioni"); con "=" davanti solo la parola intera.
   */
  keywords: string[];
};

/** L'ordine decide i pareggi: prima i servizi più specifici, per ultimo il generico «sito web». */
const CATEGORIES: Category[] = [
  {
    key: "ecommerce",
    label: "E-commerce",
    keywords: [
      "e-commerce", "ecommerce", "e commerce", "negozio online", "negozio on line", "shop online", "online shop", "online store",
      "webshop", "web shop", "onlineshop", "shopify", "woocommerce", "prestashop", "magento", "carrello", "checkout",
      "vendere online", "vendita online", "vendite online", "sell online", "selling online", "marketplace", "dropshipping",
      "magazin online", "magazin virtual", "tienda online", "tienda en linea", "boutique en ligne", "boutique en ligne",
      "boutique e-commerce", "sklep internetowy", "sklep online", "e-shop", "eshop",
    ],
  },
  {
    key: "cybersecurity",
    label: "Cybersecurity",
    keywords: [
      "cybersecurity", "cyber security", "cybersicurezza", "sicurezza informatica", "securitate cibernetica", "ciberseguridad",
      "cybersecurite", "securite informatique", "it-sicherheit", "cybersicherheit", "penetration test", "pentest", "pen test",
      "vulnerabil", "hacker", "hackerat", "attacco informatico", "attacchi informatici", "cyber attack", "cyberattack",
      "ransomware", "malware", "phishing", "data breach", "violazione dei dati", "=owasp", "=nis2", "=nis 2", "=dora",
      "audit di sicurezza", "security audit", "test di sicurezza", "security test",
    ],
  },
  {
    key: "server",
    label: "Server Personalizzati",
    keywords: ["server", "workstation", "=gpu", "nvidia", "=rtx", "render farm", "rack", "=nas", "homelab", "xeon", "threadripper", "mining rig"],
  },
  {
    key: "ai",
    label: "AI per aziende",
    keywords: [
      "intelligenza artificiale", "artificial intelligence", "inteligenta artificiala", "inteligencia artificial",
      "intelligence artificielle", "kunstliche intelligenz", "chatbot", "chat bot", "=gpt", "chatgpt", "openai", "=llm",
      "machine learning", "agente ai", "agenti ai", "ai agent", "assistente virtuale", "virtual assistant", "=rag",
    ],
  },
  {
    key: "automations",
    label: "Automazioni B2B",
    keywords: [
      "automazion", "automatizz", "automation", "automate", "automatiz", "automatis", "automatisier", "workflow", "zapier",
      "make.com", "=n8n", "integrazion", "integration", "integrare", "=api", "sincronizz", "fatturazione automatica",
    ],
  },
  {
    key: "webapp",
    label: "Creazione WebApp",
    keywords: [
      "web app", "webapp", "web application", "applicazione web", "app web", "aplicatie web", "aplicacion web", "application web",
      "gestionale", "piattaforma", "platform", "plataforma", "platforma", "plateforme", "dashboard", "=saas", "=crm", "=erp",
      "portale", "area riservata", "software su misura", "software personalizzato", "custom software", "=app", "mobile app",
      "app mobile", "applicazione", "android", "=ios",
    ],
  },
  {
    key: "desktop",
    label: "Creazione Software Eseguibili",
    keywords: ["desktop", "eseguibil", "executable", "=exe", "programma per pc", "software per pc", "software installabil", "aplicatie desktop", "offline"],
  },
  {
    key: "seo",
    label: "Indicizzazione SEO",
    keywords: [
      "=seo", "indicizzazion", "indicizzare", "posizionamento", "motori di ricerca", "search engine", "google search", "prima pagina",
      "first page", "=serp", "ranking", "parole chiave", "keyword", "indexare", "posicionamiento", "referencement", "suchmaschin",
    ],
  },
  {
    key: "marketing",
    label: "Marketing a 360 Gradi (Organico e Paid)",
    keywords: [
      "marketing", "social media", "=social", "instagram", "facebook", "tiktok", "linkedin", "=ads", "google ads", "meta ads",
      "campagn", "campaign", "pubblicita", "advertising", "publicidad", "publicitate", "publicite", "werbung", "sponsorizz",
      "lead generation", "newsletter", "branding", "influencer", "promozion",
    ],
  },
  {
    key: "events",
    label: "Foto e video per eventi",
    keywords: [
      "fotograf", "photograph", "photoshoot", "photo shoot", "servizio fotografico", "shooting", "videomaker", "filmmaking",
      "riprese", "=drone", "aftermovie", "matrimonio", "wedding", "nunta", "=boda", "mariage", "hochzeit", "evento", "eventi",
    ],
  },
  {
    key: "webdesign",
    label: "Creazione WebDesign",
    keywords: [
      "sito web", "sito internet", "=sito", "website", "web site", "web design", "webdesign", "landing page", "restyling", "redesign",
      "=ux", "ui/ux", "sitio web", "site web", "site internet", "webseite", "homepage", "grafica",
    ],
  },
  {
    key: "custom",
    label: "Analisi personalizzata",
    keywords: [
      "analisi personalizzata", "analisi su misura", "analisi gratuita", "custom analysis", "personalized analysis", "personalised analysis",
      "tailored analysis", "analiza personalizata", "analisis personalizado", "analyse personnalisee", "individuelle analyse", "maatwerkanalyse",
    ],
  },
];

const BY_KEY = new Map(CATEGORIES.map((c) => [c.key, c]));

/** Minuscolo, senza accenti, punteggiatura ridotta a spazi (tranne . / - dentro le parole). */
function normalize(text: string): string {
  return ` ${text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9./\-\s]+/g, " ")
    .replace(/\s+/g, " ")} `;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&");

const MATCHERS = CATEGORIES.map((c) => ({
  key: c.key,
  patterns: c.keywords.map((k) =>
    k.startsWith("=") ? new RegExp(`(?<![a-z0-9])${escape(k.slice(1))}(?![a-z0-9])`) : new RegExp(`(?<![a-z0-9])${escape(k)}`),
  ),
}));

/** Punteggio per categoria = quante parole chiave diverse compaiono nel testo. */
function scores(text: string): Map<LeadCategoryKey, number> {
  const norm = normalize(text);
  const out = new Map<LeadCategoryKey, number>();
  for (const m of MATCHERS) {
    const hits = m.patterns.filter((p) => p.test(norm)).length;
    if (hits > 0) out.set(m.key, hits);
  }
  // «AI» maiuscolo come parola a sé (in italiano «ai» minuscolo è una preposizione: non si conta).
  if (/(?<![A-Za-z0-9])A\.?I\.?(?![A-Za-z0-9])/.test(text)) out.set("ai", (out.get("ai") ?? 0) + 1);
  return out;
}

/** Categorie trovate nel testo, dalla più citata; a pari punteggio vale l'ordine di CATEGORIES. */
export function detectCategories(text: string): LeadCategoryKey[] {
  const s = scores(text);
  const order = CATEGORIES.map((c) => c.key);
  return [...s.entries()].sort((a, b) => b[1] - a[1] || order.indexOf(a[0]) - order.indexOf(b[0])).map(([k]) => k);
}

export function categoryLabel(key: LeadCategoryKey): string {
  return BY_KEY.get(key)?.label ?? key;
}

/**
 * Servizio scelto nel modulo → categoria. Accetta la chiave (nuovo modulo), il nome italiano
 * (landing e-commerce, vecchie pagine in cache) o un nome tradotto riconoscibile dalle parole chiave.
 * "", "Altro"/"Other" e valori sconosciuti → null.
 */
export function categoryFromField(raw: string): LeadCategoryKey | null {
  const value = raw.trim();
  if (value === "") return null;
  const lower = value.toLowerCase();
  const direct = CATEGORIES.find((c) => c.key === lower || c.label.toLowerCase() === lower);
  if (direct) return direct.key;
  return detectCategories(value)[0] ?? null;
}

export type LeadCategory = {
  key: LeadCategoryKey | null;
  /** Nome per il portale (campo «servizio»), oppure stringa vuota se non si riconosce nulla. */
  label: string;
  /** "form" = scelto dal visitatore; "message" = ricavato dal testo; null = non riconosciuto. */
  source: "form" | "message" | null;
  /** Altri servizi citati nel messaggio, oltre a quello principale (al massimo 3). */
  others: string[];
};

export function categorizeLead(serviceField: string, message: string): LeadCategory {
  const fromForm = categoryFromField(serviceField);
  const inText = detectCategories(message);
  const key = fromForm ?? inText[0] ?? null;
  const others = inText.filter((k) => k !== key).slice(0, 3).map(categoryLabel);
  return { key, label: key ? categoryLabel(key) : "", source: fromForm ? "form" : key ? "message" : null, others };
}

/** Righe da mettere in testa al messaggio, così chi legge nel portale o nell'email vede subito come è stata classificata. */
export function categoryNote(c: LeadCategory): string {
  const lines: string[] = [];
  if (c.source === "message") lines.push(`[Servizio riconosciuto dal testo del messaggio: ${c.label}]`);
  if (c.others.length > 0) lines.push(`[Citati anche: ${c.others.join(", ")}]`);
  return lines.join("\n");
}
