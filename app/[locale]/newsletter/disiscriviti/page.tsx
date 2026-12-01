import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { GlassScene } from "@/components/ui/LiquidGlass";
import TokenAction from "@/components/newsletter/TokenAction";

// Pagina di servizio raggiunta dal link nelle email: non va indicizzata.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function NewsletterTokenPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ t?: string }>;
}) {
  const { locale } = await params;
  const { t = "" } = await searchParams;
  setRequestLocale(locale);
  return (
    <GlassScene className="container-core829 glass-light py-24 lg:py-32" backdrop="/brand/glass-light.webp">
      <div className="mx-auto max-w-xl">
        <TokenAction mode="unsubscribe" token={t} />
      </div>
    </GlassScene>
  );
}
