import { contentLocale, getPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";
import { routing } from "@/i18n/routing";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const DESCRIPTIONS: Record<string, string> = {
  it: "Design, software e crescita digitale.",
  en: "Design, software and digital growth.",
  ro: "Design, software și creștere digitală.",
  fr: "Design, logiciel et croissance numérique.",
  de: "Design, Software und digitales Wachstum.",
  es: "Diseño, software y crecimiento digital.",
  nl: "Design, software en digitale groei.",
  pl: "Design, oprogramowanie i wzrost cyfrowy.",
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Feed RSS 2.0 degli articoli (italiano per /it, inglese per tutte le altre lingue). */
export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = contentLocale(locale);
  const posts = await getPosts(lang);
  const base = `${SITE_URL}/${lang}`;
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${base}/blog/${p.slug}</link>
      <guid isPermaLink="true">${base}/blog/${p.slug}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
${p.tags.map((t) => `      <category>${esc(t)}</category>`).join("\n")}
    </item>`
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>CORE829 Blog</title>
    <link>${base}/blog</link>
    <atom:link href="${base}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>${esc(DESCRIPTIONS[lang] ?? DESCRIPTIONS.en)}</description>
    <language>${lang}</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
