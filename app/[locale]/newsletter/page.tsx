import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GlassScene } from "@/components/ui/LiquidGlass";
import NewsletterForm from "@/components/newsletter/NewsletterForm";
import { buildAlternates, ogDefaults } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "newsletter" });
  const title = `${t("kicker")} — CORE829`;
  const description = t("subtitle");
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, "/newsletter"),
    openGraph: ogDefaults(locale, { title, description }),
    twitter: { title, description },
  };
}

export default async function NewsletterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "newsletter" });
  const points = t.raw("points") as { t: string; d: string }[];

  return (
    <GlassScene className="container-core829 glass-light py-24 lg:py-32" backdrop="/brand/glass-light.webp">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="kicker">{t("kicker")}</p>
          <h1 className="mt-4 text-section-title">{t("title")}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-muted">{t("subtitle")}</p>

          <h2 className="mt-14 text-sm font-semibold uppercase tracking-widest text-foreground-muted">{t("whatTitle")}</h2>
          <ul className="mt-6 space-y-6">
            {points.map((p, i) => (
              <li key={p.t} className="flex gap-4">
                <span aria-hidden className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-foreground font-mono text-xs text-background">
                  0{i + 1}
                </span>
                <div>
                  <p className="font-semibold tracking-tight">{p.t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground-muted">{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="self-start rounded-3xl border border-border bg-surface p-8 sm:p-10">
          <NewsletterForm source="newsletter-page" />
          <p className="mt-6 border-t border-border pt-5 text-xs leading-relaxed text-foreground-muted">{t("frequency")}</p>
        </div>
      </div>
    </GlassScene>
  );
}
