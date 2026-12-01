import { GLASS } from "@/lib/glass";
import { GlassScene } from "@/components/ui/LiquidGlass";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { withSeoOverride } from "@/lib/seoOverride";
import { buildAlternates, pageDescription, ogDefaults } from "@/lib/seo";

async function baseMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = `${t("careers")} — CORE829`;
  const description = pageDescription(locale, t, "descCareers");
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, "/careers"),
    openGraph: ogDefaults(locale, { title, description }),
    twitter: { title, description },
  };
}

export async function generateMetadata(props: Parameters<typeof baseMetadata>[0]): Promise<Metadata> {
  const { locale } = await props.params;
  return withSeoOverride(await baseMetadata(props), locale, "careers");
}

export default async function CareersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "careersPage" });

  return (
    <div>
      <GlassScene className="container-core829 py-24 lg:py-32 glass-light" backdrop="/brand/glass-light.webp">
        <p className="kicker">{t("kicker")}</p>
        <h1 className="mt-4 text-section-title">{t("title")}</h1>
        <p className="mt-6 max-w-2xl text-lg text-foreground-muted">
          {t("subtitle")}
        </p>

        <div {...GLASS} className="glass-card mt-16 max-w-2xl rounded-3xl border border-border bg-surface p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-foreground-muted">
            {t("comingSoon")}
          </p>
          <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
            {t("applyTitle")}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
            {t("applyDesc")}
          </p>
          <div className="mt-8">
            <Button
              href="mailto:hello@core829.net?subject=Spontaneous%20application"
              variant="primary"
            >
              {t("applyButton")}
            </Button>
          </div>
        </div>
      </GlassScene>
    </div>
  );
}