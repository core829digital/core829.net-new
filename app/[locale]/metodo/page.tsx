import { GlassScene } from "@/components/ui/LiquidGlass";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import PinnedSteps from "@/components/animations/PinnedSteps";
import { withSeoOverride } from "@/lib/seoOverride";
import { buildAlternates, pageDescription, ogDefaults } from "@/lib/seo";

async function baseMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = `${t("method")} — CORE829`;
  const description = pageDescription(locale, t, "descMethod");
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, "/metodo"),
    openGraph: ogDefaults(locale, { title, description }),
    twitter: { title, description },
  };
}

export async function generateMetadata(props: Parameters<typeof baseMetadata>[0]): Promise<Metadata> {
  const { locale } = await props.params;
  return withSeoOverride(await baseMetadata(props), locale, "metodo");
}

export default async function MetodoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "methodPage" });

  return (
    <div>
      <GlassScene className="container-core829 py-24 lg:py-32 glass-light" backdrop="/brand/glass-light.webp">
        <p className="kicker">{t("kicker")}</p>
        <h1 className="mt-4 text-section-title">{t("title")}</h1>
        <p className="mt-6 max-w-2xl text-lg text-foreground-muted">
          {t("subtitle")}
        </p>
      </GlassScene>

      <PinnedSteps />

      <GlassScene className="container-core829 py-24 glass-light" backdrop="/brand/glass-light.webp">
        <div className="max-w-2xl">
          <h2 className="text-xl font-semibold tracking-tight">
            {t("approachTitle")}
          </h2>
          <p className="mt-4 leading-relaxed text-foreground-muted">
            {t("approach")}
          </p>
        </div>
      </GlassScene>
    </div>
  );
}