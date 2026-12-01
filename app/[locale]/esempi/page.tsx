import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GlassScene } from "@/components/ui/LiquidGlass";
import { Button } from "@/components/ui/Button";
import ComparisonViewer from "@/components/examples/ComparisonViewer";
import type { CaseId } from "@/components/examples/mockups";
import { buildAlternates, ogDefaults } from "@/lib/seo";

const CASES: CaseId[] = ["home", "booking", "dash"];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "examples" });
  const title = `${t("kicker")} — CORE829`;
  const description = t("subtitle");
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, "/esempi"),
    openGraph: ogDefaults(locale, { title, description }),
    twitter: { title, description },
  };
}

export default async function ExamplesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "examples" });

  return (
    <GlassScene className="container-core829 glass-light py-24 lg:py-32" backdrop="/brand/glass-light.webp">
      <p className="kicker">{t("kicker")}</p>
      <h1 className="mt-4 max-w-4xl text-section-title">{t("title")}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground-muted">{t("subtitle")}</p>
      <p className="mt-4 max-w-3xl text-sm text-foreground-muted">{t("disclaimer")}</p>

      <div className="mt-16 space-y-24">
        {CASES.map((id, i) => (
          <div key={id} id={id} className="scroll-mt-28">
            <ComparisonViewer caseId={id} index={i + 1} total={CASES.length} />
          </div>
        ))}
      </div>

      <div className="mt-24 flex flex-col gap-6 rounded-3xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div className="max-w-2xl">
          <h2 className="text-xl font-semibold tracking-tight">{t("ctaTitle")}</h2>
          <p className="mt-2 text-foreground-muted">{t("ctaDesc")}</p>
        </div>
        <Button href="/contatti" variant="primary" className="shrink-0">
          {t("ctaButton")}
        </Button>
      </div>
    </GlassScene>
  );
}
