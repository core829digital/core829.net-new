import { GlassScene } from "@/components/ui/LiquidGlass";
import { GLASS } from "@/lib/glass";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import ContactForm from "@/components/forms/ContactForm";
import { COMPANY, EMAILS, FOUNDERS } from "@/lib/constants";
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
  const title = `${t("contact")} — CORE829`;
  const description = pageDescription(locale, t, "descContact");
  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, "/contatti"),
    openGraph: ogDefaults(locale, { title, description }),
    twitter: { title, description },
  };
}

export async function generateMetadata(props: Parameters<typeof baseMetadata>[0]): Promise<Metadata> {
  const { locale } = await props.params;
  return withSeoOverride(await baseMetadata(props), locale, "contatti");
}

export default async function ContattiPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contactPage" });
  const tEmails = await getTranslations({ locale, namespace: "contactEmails" });
  const tFounders = await getTranslations({ locale, namespace: "founders" });

  return (
    <div>
      <GlassScene className="container-core829 glass-light py-24 lg:py-32" backdrop="/brand/glass-light.webp">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="kicker">{t("kicker")}</p>
            <h1 className="mt-3 text-section-title">{t("title")}</h1>
            <p className="mt-4 text-foreground-muted">{t("subtitle")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={bookingUrl(locale)} variant="primary">
                {t("ctaButton")}
              </Button>
              <a
                href={`tel:${COMPANY.phoneIt.replace(/\s/g, "")}`}
                className="link-ghost text-sm"
              >
                {t("companyPhones")}
              </a>
            </div>
            <div className="mt-8 border-t border-border pt-6">
              <p className="text-sm font-semibold text-foreground">
                {t("existingClient")}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                <a
                  href="mailto:projects@core829.net"
                  className="font-medium text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent"
                >
                  projects@core829.net
                </a>{" "}
                — {t("projectsMail")}
              </p>
            </div>
          </div>

          <div {...GLASS} className="glass-card rounded-3xl border border-border bg-surface p-8">
            <ContactForm />
          </div>
        </div>

        <div {...GLASS} className="glass-card mt-16 rounded-3xl border border-border bg-surface p-8 md:max-w-3xl">
          <p className="tech-label">{COMPANY.legalName}</p>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-foreground-muted">
                {t("companyAddress")}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {COMPANY.address}
              </p>
              <p className="mt-2 text-xs text-foreground-muted">
                Reg. Com. {COMPANY.regCom} · CUI {COMPANY.cui}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-foreground-muted">
                {t("companyHours")}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {COMPANY.hours}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2">
            {FOUNDERS.map((person) => (
              <div key={person.key}>
                <p className="text-xs font-semibold uppercase tracking-widest text-foreground-muted">
                  {tFounders(person.key)}
                </p>
                <p className="mt-2 text-sm font-medium text-foreground">
                  {person.name}
                </p>
                <p className="mt-1 space-y-1 text-sm leading-relaxed text-foreground-muted">
                  {person.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="block transition-colors hover:text-accent"
                    >
                      {phone}
                    </a>
                  ))}
                  {person.whatsapp && (
                    <a
                      href={`https://wa.me/${person.whatsapp.replace(/[^\d]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block transition-colors hover:text-accent"
                    >
                      WhatsApp: {person.whatsapp}
                    </a>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 md:max-w-3xl">
          <p className="tech-label">{tEmails("heading")}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground-muted">
            {tEmails("intro")}
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {EMAILS.map(({ key, address }) => (
              <li key={key}>
                <a
                  href={`mailto:${address}`}
                  className="group block h-full rounded-2xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-accent"
                >
                  <span className="block text-xs font-semibold uppercase tracking-widest text-accent">
                    {tEmails(`${key}.label`)}
                  </span>
                  <span className="mt-2 block break-all text-sm font-medium text-foreground">
                    {address}
                  </span>
                  <span className="mt-2 block text-xs leading-relaxed text-foreground-muted">
                    {tEmails(`${key}.desc`)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </GlassScene>
    </div>
  );
}