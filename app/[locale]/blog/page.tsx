import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GlassScene } from "@/components/ui/LiquidGlass";
import BlogIndex from "@/components/blog/BlogIndex";
import NewsletterForm from "@/components/newsletter/NewsletterForm";
import { contentLocale, getPosts, isBlogLocale } from "@/lib/blog";
import { SITE_URL, buildAlternates, ogDefaults } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  const title = `${t("kicker")} — CORE829`;
  const description = t("subtitle");
  return {
    title: { absolute: title },
    description,
    alternates: {
      ...buildAlternates(locale, "/blog"),
      types: { "application/rss+xml": `${SITE_URL}/${contentLocale(locale)}/blog/rss.xml` },
    },
    openGraph: { ...ogDefaults(locale, { title, description }), url: `${SITE_URL}/${locale}/blog` },
    twitter: { title, description },
  };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "blog" });
  const tn = await getTranslations({ locale, namespace: "newsletter" });
  const posts = await getPosts(locale);
  const fmt = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

  return (
    <GlassScene className="container-core829 glass-light py-24 lg:py-32" backdrop="/brand/glass-light.webp">
      <p className="kicker">{t("kicker")}</p>
      <h1 className="mt-4 text-section-title">{t("title")}</h1>
      <p className="mt-6 max-w-2xl text-lg text-foreground-muted">{t("subtitle")}</p>
      {!isBlogLocale(locale) && <p className="mt-3 text-sm text-foreground-muted">{t("englishNote")}</p>}

      <div className="mt-14">
        <BlogIndex
          posts={posts.map((p) => ({
            slug: p.slug,
            title: p.title,
            description: p.description,
            tags: p.tags,
            dateLabel: fmt.format(new Date(p.date)),
            readingMinutes: p.readingMinutes,
          }))}
        />
      </div>

      <div className="mt-20 grid grid-cols-1 items-start gap-10 rounded-3xl border border-border bg-surface p-8 sm:p-10 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{tn("postCtaTitle")}</h2>
          <p className="mt-2 text-foreground-muted">{tn("postCtaDesc")}</p>
          <a href={`/${contentLocale(locale)}/blog/rss.xml`} className="mt-4 inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-accent">
            {t("rss")}
          </a>
        </div>
        <NewsletterForm variant="compact" source="blog-index" />
      </div>
    </GlassScene>
  );
}
