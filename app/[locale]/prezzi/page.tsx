import { GlassScene } from "@/components/ui/LiquidGlass";
import { GLASS } from "@/lib/glass";
import { Metadata } from "next";
import { buttonClasses } from "@/components/ui/buttonStyles";
import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { withSeoOverride } from "@/lib/seoOverride";
import { buildAlternates, pageDescription, ogDefaults } from "@/lib/seo";
import { bookingUrl } from "@/lib/booking";

async function baseMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = `${t("pricing")} — CORE829`;
  const description = pageDescription(locale, t, "descPricing");
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, "/prezzi"),
    openGraph: ogDefaults(locale, { title, description }),
    twitter: { title, description },
  };
}

export async function generateMetadata(props: Parameters<typeof baseMetadata>[0]): Promise<Metadata> {
  const { locale } = await props.params;
  return withSeoOverride(await baseMetadata(props), locale, "prezzi");
}

export default async function PrezziPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pricingPage" });

  return (
    <div>
      <GlassScene className="container-core829 glass-light py-24 lg:py-32" backdrop="/brand/glass-light.webp">
        <p className="kicker">{t("kicker")}</p>
        <h1 className="mt-4 text-section-title">{t("title")}</h1>
        <p className="mt-6 max-w-2xl text-lg text-foreground-muted">
          {t("subtitle")}
        </p>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div {...GLASS} className="glass-card flex flex-col rounded-3xl border border-border bg-surface p-8">
            <h2 className="text-lg font-semibold tracking-tight">
              {t("projectTitle")}
            </h2>
            <p className="mt-4 flex-1 text-foreground-muted">{t("projectDesc")}</p>
            <a
              {...GLASS}
              href={bookingUrl(locale)}
              className={buttonClasses("primary", "mt-6")}
            >
              {t("helloCta")}
            </a>
          </div>
          <div {...GLASS} className="glass-card flex flex-col rounded-3xl border border-border bg-surface p-8">
            <h2 className="text-lg font-semibold tracking-tight">
              {t("retainerTitle")}
            </h2>
            <p className="mt-4 flex-1 text-foreground-muted">{t("retainerDesc")}</p>
            <a
              {...GLASS}
              href="mailto:sales@core829.net?subject=Retainer%20%26%20large%20projects"
              className={buttonClasses("primary", "mt-6")}
            >
              {t("contactSales")}
            </a>
          </div>
          <div {...GLASS} className="glass-card flex flex-col rounded-3xl border border-border bg-surface p-8">
            <h2 className="text-lg font-semibold tracking-tight">
              {t("partnershipTitle")}
            </h2>
            <p className="mt-4 flex-1 text-foreground-muted">{t("partnershipDesc")}</p>
            <a
              {...GLASS}
              href="mailto:partnerships@core829.net?subject=Partnership%20proposal"
              className={buttonClasses("secondary", "mt-6")}
            >
              {t("partnershipCta")}
            </a>
          </div>
        </div>

        <div className="mt-16 max-w-xl">
          <div {...GLASS} className="glass-card rounded-xl border border-accent bg-surface p-8">
            <h2 className="text-lg font-semibold tracking-tight">
              {t("contactSales")}
            </h2>
            <p className="mt-4 text-foreground-muted">{t("contactSalesHint")}</p>
            <a
              {...GLASS}
              href="mailto:sales@core829.net"
              className={buttonClasses("primary", "mt-6")}
            >
              {t("contactSales")} — sales@core829.net
            </a>
          </div>
        </div>
      </GlassScene>
    </div>
  );
}