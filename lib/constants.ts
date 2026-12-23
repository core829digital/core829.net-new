import {
  Workflow,
  PenTool,
  Terminal,
  LayoutGrid,
  TrendingUp,
  Server,
  Megaphone,
  ShieldCheck,
  Gauge,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface ServiceMeta {
  key: string;
  anchorId: string;
  icon: LucideIcon;
  /**
   * Nasconde il servizio da nav, footer, griglie, sitemap e JSON-LD, e fa
   * rispondere 404 alla sua pagina dedicata — senza toccare l'ordine o gli
   * indici dell'array (che devono restare allineati a solution.services
   * nei messaggi i18n). Rimuovere il flag per ripubblicarlo.
   */
  hidden?: boolean;
}

/**
 * Ordine dei 7 servizi (coerente con i messaggi i18n e con il footer).
 * Gli anchor id permettono al footer di puntare alle singole card.
 */
export const SERVICES_META: ServiceMeta[] = [
  { key: "server", anchorId: "servizio-server", icon: Server },
  { key: "automations", anchorId: "servizio-automazioni", icon: Workflow },
  { key: "webdesign", anchorId: "servizio-webdesign", icon: PenTool },
  { key: "webapp", anchorId: "servizio-webapp", icon: LayoutGrid },
  { key: "desktop", anchorId: "servizio-desktop", icon: Terminal },
  { key: "seo", anchorId: "servizio-seo", icon: TrendingUp },
  { key: "marketing", anchorId: "servizio-marketing", icon: Megaphone },
];

/** Servizi pubblicamente visibili, con l'indice originale preservato per i lookup i18n. */
export const VISIBLE_SERVICES_META = SERVICES_META.map((s, index) => ({
  ...s,
  index,
})).filter((s) => !s.hidden);

export interface ClientMeta {
  key: string;
  anchorId: string;
  /** Sito pubblico. Assente se il progetto non ha (ancora) un indirizzo pubblico confermato. */
  url?: string;
  /** Raggruppa progetti dello stesso cliente (conteggio dei clienti distinti). */
  clientGroup?: string;
  /** Prodotto proprio di CORE829 (non un cliente): resta nei case study ma non conta come cliente. */
  ownProduct?: boolean;
}

export const CLIENTS_META: ClientMeta[] = [
  {
    key: "onespec",
    anchorId: "cliente-onespec",
    url: "https://www.onespec.eu/",
    ownProduct: true,
  },
  { key: "winex", anchorId: "cliente-winex", url: "https://www.winex.ro/it" },
  {
    key: "andromedia",
    anchorId: "cliente-andromedia",
    url: "https://andromediaweb-it.vercel.app/",
  },
  {
    key: "doctor-haus",
    anchorId: "cliente-doctor-haus",
    url: "https://doctor-haus.com",
  },
  { key: "revive", anchorId: "cliente-revive", url: "https://getrevive.app" },
  { key: "bidwyz", anchorId: "cliente-bidwyz", url: "https://bidwyz.com" },
  {
    key: "dbyoung",
    anchorId: "cliente-dbyoung",
    url: "https://www.dbyoung.it",
    clientGroup: "dbyoung",
  },
  {
    key: "events-dbyoung",
    anchorId: "cliente-events-dbyoung",
    url: "https://events.dbyoung.it",
    clientGroup: "dbyoung",
  },
  // Dominio di produzione non ancora definitivo: nessun link pubblico.
  { key: "giemme-doors", anchorId: "cliente-giemme-doors" },
  { key: "dottor-canapa", anchorId: "cliente-dottor-canapa", url: "https://dottorcanapa.com/" },
  { key: "sara-calligrafia", anchorId: "cliente-sara-calligrafia", url: "https://saracalligrafia.com/" },
  { key: "the-office-agency", anchorId: "cliente-the-office-agency", url: "https://theofficeagency.it/" },
  { key: "quartoatto", anchorId: "cliente-quartoatto", url: "https://quartoatto.com/" },
  { key: "cera-una-volta", anchorId: "cliente-cera-una-volta", url: "https://gelateriaceraunavolta.com/" },
  // Prodotto proprio di CORE829 (Recon): il link porta alla versione online.
  { key: "recon", anchorId: "cliente-recon", url: "https://api-goverment-customs-service-for-r.vercel.app/", ownProduct: true },
];

/** Solo i clienti reali (esclude i prodotti propri): stats e "Con chi abbiamo lavorato". */
export const REAL_CLIENTS_META = CLIENTS_META.filter((c) => !c.ownProduct);

/** Numero di clienti distinti (progetti dello stesso cliente contano una volta). */
export const REAL_CLIENTS_COUNT = new Set(
  REAL_CLIENTS_META.map((c) => c.clientGroup ?? c.key)
).size;

export const clientAnchorIds = CLIENTS_META.map((c) => ({ id: c.anchorId }));

/**
 * Screenshot reali dei client (chiave = dominio mostrato nel case study, come
 * nel file in /public/core829-client-ss). Ogni voce è una lista: una sola
 * immagine = cornice statica; più immagini = carousel in loop.
 * Formato 1920×960 (2:1), WebP q82. I clienti senza screenshot cadono sul
 * mockup astratto.
 */
export const CLIENT_SCREENSHOTS: Record<string, string[]> = {
  "dottorcanapa.com": ["/core829-client-ss/dottorcanapa.com.webp"],
  "saracalligrafia.com": ["/core829-client-ss/saracalligrafia.com.webp"],
  "theofficeagency.it": ["/core829-client-ss/theofficeagency.it.webp"],
  "quartoatto.com": ["/core829-client-ss/quartoatto.com.webp"],
  "gelateriaceraunavolta.com": ["/core829-client-ss/gelateriaceraunavolta.com.webp"],
  "onespec.eu": [
    "/core829-client-ss/onespec.eu.webp",
    "/core829-client-ss/onespec.eu-2.webp",
    "/core829-client-ss/onespec.eu-3.webp",
    "/core829-client-ss/onespec.eu-4.webp",
  ],
  "winex.ro": [
    "/core829-client-ss/winex.ro.webp",
    "/core829-client-ss/winex.ro-2.webp",
    "/core829-client-ss/winex.ro-3.webp",
  ],
  "andromediaweb-it.vercel.app": [
    "/core829-client-ss/andromediaweb-it.vercel.app.webp",
  ],
  "doctor-haus.com": ["/core829-client-ss/doctor-haus.com.webp"],
  "getrevive.app": ["/core829-client-ss/getrevive.app.webp"],
  "bidwyz.com": ["/core829-client-ss/bidwyz.com.webp"],
  // Hero di dbyoung.it: video di sfondo ospitato su CDN esterna, quindi non catturabile.
  "dbyoung.it": [
    "/core829-client-ss/dbyoung.it.webp",
    "/core829-client-ss/dbyoung.it-2.webp",
  ],
  recon: [
    "/core829-client-ss/recon.webp",
    "/core829-client-ss/recon-2.webp",
    "/core829-client-ss/recon-3.webp",
  ],
  "events.dbyoung.it": ["/core829-client-ss/events.dbyoung.it.webp"],
  "giemmedoors.it": [
    "/core829-client-ss/giemmedoors.it.webp",
    "/core829-client-ss/giemmedoors.it-2.webp",
    "/core829-client-ss/giemmedoors.it-3.webp",
  ],
};

/**
 * Loghi reali dei client (chiave = key in CLIENTS_META, come i file
 * copiati in /public/logos dalla cartella fornita /public/branding+foto).
 * Convertiti in WebP per prestazioni.
 */
export const CLIENT_LOGOS: Record<string, string> = {
  onespec: "/logos/onespec.webp",
  andromedia: "/logos/andromedia.webp",
  "doctor-haus": "/logos/doctor-haus.webp",
  winex: "/logos/winex.webp",
  revive: "/logos/revive.webp",
  bidwyz: "/logos/bidwyz.webp",
  dbyoung: "/logos/dbyoung.webp",
  "events-dbyoung": "/logos/events-dbyoung.webp",
  "giemme-doors": "/logos/giemme-doors.webp",
  "dottor-canapa": "/logos/dottor-canapa.webp",
  "sara-calligrafia": "/logos/sara-calligrafia.webp",
  "the-office-agency": "/logos/the-office-agency.webp",
  "quartoatto": "/logos/quartoatto.webp",
  "cera-una-volta": "/logos/cera-una-volta.webp",
  // recon: nessun logo (prodotto in sviluppo): nei marquee compare solo il nome.
};

/**
 * Dimensioni intrinseche (px) dei loghi in /public/logos, usate per riservare
 * lo spazio prima del caricamento (nessun salto di layout nei marquee).
 * I loghi sono già ritagliati e, tranne Doctor Haus, monocromi (#1a1a1a).
 */
export const CLIENT_LOGO_SIZE: Record<string, { w: number; h: number }> = {
  onespec: { w: 563, h: 160 },
  andromedia: { w: 900, h: 133 },
  "doctor-haus": { w: 402, h: 160 },
  winex: { w: 447, h: 160 },
  revive: { w: 206, h: 160 },
  bidwyz: { w: 143, h: 160 },
  dbyoung: { w: 177, h: 160 },
  "events-dbyoung": { w: 160, h: 160 },
  "giemme-doors": { w: 470, h: 160 },
  "dottor-canapa": { w: 600, h: 160 },
  "sara-calligrafia": { w: 547, h: 160 },
  "the-office-agency": { w: 226, h: 160 },
  "quartoatto": { w: 919, h: 160 },
  "cera-una-volta": { w: 168, h: 160 },
};

/** Loghi solo-simbolo (senza testo): nei marquee si affianca il nome. */
export const CLIENT_LOGO_ICON_ONLY = new Set([
  "revive",
  "bidwyz",
  "doctor-haus",
  "dbyoung",
  "events-dbyoung",
]);

/** Loghi a colori che si mostrano in grigio e tornano a colori all'hover. */
export const CLIENT_LOGO_COLOR = new Set([
  "doctor-haus",
  "dbyoung",
  "events-dbyoung",
  "giemme-doors",
]);

/**
 * Dati societari CORE829 SRL (condivisi, non dipendono dalla lingua).
 * Usati in footer, JSON-LD, pagina contatti e legali.
 */
export const COMPANY = {
  name: "CORE829 SRL",
  legalName: "CORE829 SRL",
  address: "Str. Mihai Eminescu, 10, Roman, Romania",
  regCom: "J2026029428009",
  cui: "54616345",
  cif: "54616345",
  phoneRo: "+40 766 668 482",
  phoneIt: "+39 375 946 8881",
  email: "hello@core829.net",
  /** Disponibilità: sempre attivi. */
  hours: "24/7",
};

/**
 * Fondatore e co-fondatore CORE829, con le rispettive linee dirette.
 * `phones` è sempre un array (anche con un solo numero) per uniformità
 * di rendering; `whatsapp`, se presente, è lo stesso numero raggiungibile
 * anche su WhatsApp.
 */
export const FOUNDERS = [
  {
    key: "founder",
    name: "Stefan Serban",
    phones: [COMPANY.phoneRo, COMPANY.phoneIt],
    whatsapp: undefined as string | undefined,
  },
  {
    key: "cofounder",
    name: "Vasile Serban",
    phones: ["+40 766 231 632"],
    whatsapp: "+40 766 231 632" as string | undefined,
  },
] as const;

/**
 * Caselle di posta aziendali, ciascuna pensata per uno scenario di contatto.
 * `key` coincide con la chiave i18n (contactEmails.<key>.label / .desc).
 */
export const EMAILS = [
  { key: "hello", address: "hello@core829.net" },
  { key: "office", address: "office@core829.net" },
  { key: "partnerships", address: "partnerships@core829.net" },
  { key: "sales", address: "sales@core829.net" },
  { key: "projects", address: "projects@core829.net" },
] as const;

/** Indirizzo predefinito ricevente per i nuovi lead dal form. */
export const LEAD_EMAIL = "hello@core829.net";

/** Icone per la bento grid delle capability trasversali. */
export const FEATURE_ICON_MAP: Record<string, LucideIcon> = {
  Server,
  ShieldCheck,
  TrendingUp,
  Workflow,
  Gauge,
  Zap,
};

/**
 * Indirizzo del portale clienti (app separata, con login e link personali).
 * Sovrascrivibile con NEXT_PUBLIC_PORTAL_URL (es. per prove su un dominio provvisorio).
 */
export const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL ?? "https://portal.core829.net";

/**
 * Reparto e-commerce: landing dedicata su un proprio dominio (repository ecommerce.core829.net).
 * Compare per primo nell'header, nel footer, nella home e nel modulo contatti.
 */
export const ECOMMERCE_URL = process.env.NEXT_PUBLIC_ECOMMERCE_URL ?? "https://ecommerce.core829.net";

/**
 * Reparto cybersecurity (penetration test): sito dedicato su un proprio dominio (repository cybersecurity.core829.net).
 * Compare subito dopo l'e-commerce nell'header, nel footer e nel modulo contatti.
 */
export const CYBER_URL = process.env.NEXT_PUBLIC_CYBER_URL ?? "https://cyber.core829.net";

/**
 * Reparto design: landing dedicata su un proprio dominio (repository design.core829.net).
 * Compare subito dopo la cybersecurity nell'header e nel footer.
 */
export const DESIGN_URL = process.env.NEXT_PUBLIC_DESIGN_URL ?? "https://design.core829.net";

/**
 * Indirizzo di design.core829.net nella lingua del visitatore: il sito esiste solo in italiano
 * (sulla radice) e in inglese (con ?lang=en), quindi tutte le altre lingue ricevono l'inglese.
 */
export function designUrl(locale: string): string {
  const root = DESIGN_URL.replace(/\/+$/, "");
  return locale === "it" ? root : `${root}/?lang=en`;
}

/** Lingue disponibili sui siti dei reparti (ecommerce.core829.net, cyber.core829.net): italiano sulla radice, le altre con prefisso. */
const SUBSITE_LOCALES = ["en", "ro", "de"] as const;

/**
 * Indirizzo di un sito di reparto nella lingua del visitatore: /en, /ro, /de se disponibile,
 * italiano sulla radice, inglese per tutte le altre lingue di core829.net.
 */
export function subsiteUrl(base: string, locale: string): string {
  const root = base.replace(/\/+$/, "");
  if (locale === "it") return root;
  return `${root}/${(SUBSITE_LOCALES as readonly string[]).includes(locale) ? locale : "en"}`;
}
