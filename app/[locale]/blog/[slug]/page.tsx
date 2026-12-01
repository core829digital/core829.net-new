import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { GlassScene } from "@/components/ui/LiquidGlass";
import { Button } from "@/components/ui/Button";
import PostMarkdown from "@/components/blog/PostMarkdown";
import PostToc from "@/components/blog/PostToc";
import ShareBar from "@/components/blog/ShareBar";
import NewsletterForm from "@/components/newsletter/NewsletterForm";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { GLASS } from "@/lib/glass";
import { getPost, getPosts, getRelated, getTranslations as getPostTranslations } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";

export async function generateStaticParams() {
  const out: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const p of await getPosts(locale)) out.push({ locale, slug: p.slug });
  }
  return out;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(locale, slug);
  if (!post) return {};
  const translations = await getPostTranslations(post.id);
  const langs: Record<string, string> = {};
  for (const [l, p] of Object.entries(translations)) langs[l] = `${SITE_URL}/${l}/blog/${p!.slug}`;
  if (translations.en) langs["x-default"] = langs.en;
  // Le lingue senza articoli propri mostrano la versione inglese: il canonico è quello dell'articolo originale.
  const canonical = `${SITE_URL}/${post.locale}/blog/${post.slug}`;
  // Sotto i ~60 caratteri il titolo non viene troncato nei risultati: il marchio si aggiunge solo se c'è spazio.
  const title = post.title.length + 10 <= 60 ? `${post.title} — CORE829` : post.title;
  return {
    title: { absolute: title },
    description: post.description,
    authors: [{ name: post.author }],
    alternates: { canonical, languages: langs },
    openGraph: {
      title,
      description: post.description,
      type: "article",
      url: canonical,
      siteName: "CORE829",
      locale: post.locale,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: { title, description: post.description },
  };
}

export default async function PostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = await getPost(locale, slug);
  if (!post) notFound();

  const t = await getTranslations({ locale, namespace: "blog" });
  const tn = await getTranslations({ locale, namespace: "newsletter" });
  const related = await getRelated(post);
  const fmt = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  const url = `${SITE_URL}/${post.locale}/blog/${post.slug}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      inLanguage: post.locale,
      keywords: post.tags.join(", "),
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "CORE829", url: SITE_URL },
      publisher: { "@type": "Organization", name: "CORE829", logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/app-icon-512.png` } },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("home"), item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: t("kicker"), item: `${SITE_URL}/${locale}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <GlassScene className="container-core829 glass-light py-20 lg:py-28" backdrop="/brand/glass-light.webp">
      {jsonLd.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj).replace(/</g, "\\u003c") }} />
      ))}

      <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-foreground">
        <ArrowLeft aria-hidden className="h-4 w-4" />
        {t("backToBlog")}
      </Link>

      <header lang={post.locale} className="mt-6 max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{post.tags.join(" · ")}</p>
        <h1 className="mt-4 text-section-title">{post.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-foreground-muted">{post.description}</p>
        <p className="mt-6 text-sm text-foreground-muted">
          {t("by", { author: post.author })} · <time dateTime={post.date}>{t("published", { date: fmt.format(new Date(post.date)) })}</time> ·{" "}
          {t("readMinutes", { min: post.readingMinutes })}
        </p>
        {post.locale !== locale && <p className="mt-2 text-sm text-foreground-muted">{t("englishNote")}</p>}
      </header>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-20">
        <article lang={post.locale} className="min-w-0 max-w-3xl">
          <PostMarkdown source={post.body} />

          <div className="mt-14 border-t border-border pt-8">
            <p className="mb-4 text-sm font-semibold">{t("share")}</p>
            <ShareBar title={post.title} />
          </div>

          <div {...GLASS} className="glass-card mt-14 rounded-3xl border border-border bg-surface p-8 sm:p-10">
            <h2 className="text-xl font-semibold tracking-tight">{tn("postCtaTitle")}</h2>
            <p className="mt-2 text-foreground-muted">{tn("postCtaDesc")}</p>
            <NewsletterForm variant="compact" source={`post:${post.id}`} className="mt-6" />
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-border bg-background p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">{t("ctaTitle")}</h2>
              <p className="mt-1 text-sm text-foreground-muted">{t("ctaDesc")}</p>
            </div>
            <Button href="/contatti" variant="primary" className="shrink-0">
              {t("ctaButton")}
            </Button>
          </div>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <PostToc headings={post.headings} />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-24" aria-labelledby="related-title">
          <h2 id="related-title" className="text-xl font-semibold tracking-tight">
            {t("related")}
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  {...GLASS}
                  href={`/blog/${p.slug}`}
                  className="card-lift glass-card group flex h-full flex-col border border-border bg-background p-6"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted">{p.tags.join(" · ")}</span>
                  <span className="mt-3 font-semibold leading-snug tracking-tight">{p.title}</span>
                  <span className="mt-auto pt-4 text-sm text-foreground-muted">{t("readMinutes", { min: p.readingMinutes })}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </GlassScene>
  );
}
