"use client";

import NewsletterForm from "@/components/newsletter/NewsletterForm";
import { GlassScene } from "@/components/ui/LiquidGlass";
import { ArrowUpRight, Building2, Phone, Mail, MapPin, Clock, UserRound, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCookieConsent } from "@/components/cookies/CookieConsentContext";
import { useGoToSection } from "@/lib/useGoToSection";
import { CYBER_URL, ECOMMERCE_URL, designUrl, subsiteUrl, SERVICES_META, clientAnchorIds, COMPANY, EMAILS, FOUNDERS } from "@/lib/constants";
import { SocialLinks } from "@/components/SocialIcons";
import { TrustpilotWidget } from "@/components/Trustpilot";
import { SimpleVersionToggle } from "@/components/layout/SimpleVersionToggle";

const CLIENT_ANCHORS = clientAnchorIds;

/**
 * Footer multi-colonna: Servizi (link alle pagine dedicate), Clienti (ancore ai case study),
 * Azienda, Social. Riga finale con copyright, dati societari placeholder e legali.
 */
export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  // Pagine di destinazione con testi dedicati solo in italiano e inglese.
  const showLanding = locale === "it" || locale === "en";
  const tFounders = useTranslations("founders");
  const tServices = useTranslations("solution.services");
  const tNav = useTranslations("nav");
  const tNewsletter = useTranslations("newsletter");
  const tCaseStudies = useTranslations("caseStudies.projects");
  const tCookies = useTranslations("cookieConsent");
  const { openPreferences } = useCookieConsent();
  const year = new Date().getFullYear();
  const goToSection = useGoToSection();

  const goTo = (hash: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    goToSection(hash);
  };

  const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
  const waHref = (phone: string) =>
    `https://wa.me/${phone.replace(/[^\d]/g, "")}`;

  const linkCls =
    "inline-flex min-h-11 min-w-11 items-center text-sm text-foreground-muted transition-[color,transform] duration-300 hover:translate-x-1 hover:text-accent";
  const metaIcon = "mt-0.5 h-3.5 w-3.5 shrink-0 text-accent";

  return (
    <footer className="border-t border-border">
    <GlassScene className="glass-light" backdrop="/brand/glass-light.webp">
      {/* Livello 1: brand + navigazione */}
      <div className="container-core829 grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        {/* Brand */}
        <div className="lg:col-span-4">
          <div className="flex flex-wrap items-center gap-4">
            <Image
              src="/brand/app-icon.svg"
              alt="CORE829"
              width={56}
              height={56}
              unoptimized
              className="h-14 w-14 rounded-[22%]"
            />
            <span className="h-10 w-px bg-border" aria-hidden />
            <Image
              src="/server-service/829%20logo%20servers%20department%20trsp.png"
              alt="CORE829 Servers"
              width={160}
              height={42}
              className="h-14 w-auto"
            />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-foreground-muted">
            {t("tagline")}
          </p>
          <SocialLinks className="mt-6" />
          <div className="mt-8 max-w-sm">
            <p className="text-sm font-semibold text-foreground">{tNewsletter("footerTitle")}</p>
            <p className="mb-4 mt-1 text-sm text-foreground-muted">{tNewsletter("footerDesc")}</p>
            <NewsletterForm variant="compact" source="footer" />
          </div>
          <TrustpilotWidget className="mt-6 w-full max-w-[220px]" />
        </div>

        {/* Navigazione */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
          {/* Servizi */}
          <div>
            <p className="text-sm font-semibold text-foreground">{t("colServices")}</p>
            <ul className="mt-3 space-y-0">
              {/* Reparto e-commerce: landing su dominio proprio, per primo come nell'header */}
              <li>
                <a href={subsiteUrl(ECOMMERCE_URL, locale)} className={linkCls}>
                  {tNav("ecommerce")}
                </a>
              </li>
              <li>
                <a href={subsiteUrl(CYBER_URL, locale)} className={linkCls}>
                  {tNav("cybersecurity")}
                </a>
              </li>
              <li>
                <a href={designUrl(locale)} className={linkCls}>
                  {tNav("design")}
                </a>
              </li>
              {SERVICES_META.map((s, i) =>
                s.hidden ? null : (
                  <li key={s.key}>
                    <Link href={`/servizi/${s.key}`} className={linkCls}>
                      {tServices(`${i}.title`)}
                    </Link>
                  </li>
                )
              )}
              {showLanding && (
                <>
                  <li>
                    <Link href="/software-su-misura" className={linkCls}>
                      {t("landingSoftware")}
                    </Link>
                  </li>
                  <li>
                    <Link href="/ai-per-aziende" className={linkCls}>
                      {t("landingAi")}
                    </Link>
                  </li>
                </>
              )}
              <li>
                <Link href="/servizi" className={linkCls}>
                  {t("colServicesAll")}
                </Link>
              </li>
              <li>
                <Link href="/prezzi" className={linkCls}>
                  {t("colPricing")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Clienti */}
          <div>
            <p className="text-sm font-semibold text-foreground">{t("colClients")}</p>
            <ul className="mt-3 space-y-0">
              {CLIENT_ANCHORS.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} onClick={goTo(`#${c.id}`)} className={linkCls}>
                    {tCaseStudies(`${i}.name`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Azienda */}
          <div>
            <p className="text-sm font-semibold text-foreground">{t("colCompany")}</p>
            <ul className="mt-3 space-y-0">
              <li>
                <a href="#hero" onClick={goTo("#hero")} className={linkCls}>
                  {t("companyAbout")}
                </a>
              </li>
              <li>
                <a href="#metodo" onClick={goTo("#metodo")} className={linkCls}>
                  {t("companyMethod")}
                </a>
              </li>
              <li>
                <Link href="/contatti" className={linkCls}>
                  {t("companyContact")}
                </Link>
              </li>
              <li>
                <Link href="/chi-siamo" className={linkCls}>
                  {t("companyAboutFull")}
                </Link>
              </li>
              <li>
                <Link href="/careers" className={linkCls}>
                  {tNav("careers")}
                </Link>
              </li>
              <li>
                <Link href="/blog" className={linkCls}>
                  {tNav("blog")}
                </Link>
              </li>
              <li>
                <Link href="/esempi" className={linkCls}>
                  {tNav("examples")}
                </Link>
              </li>
              <li>
                <Link href="/newsletter" className={linkCls}>
                  {tNav("newsletter")}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Livello 2: dati societari, contatti, referenti */}
      <div className="border-t border-border bg-surface">
        <div className="container-core829 grid grid-cols-1 gap-10 py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Dati societari */}
          <div className="space-y-3 text-sm leading-relaxed text-foreground-muted lg:col-span-3">
            <p className="flex items-start gap-2">
              <Building2 className={metaIcon} aria-hidden />
              <span>
                CORE829 SRL — Reg. Com. {COMPANY.regCom}
                <br />
                CUI / CIF {COMPANY.cui}
              </span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className={metaIcon} aria-hidden />
              <span>{COMPANY.address}</span>
            </p>
            <p className="flex items-start gap-2">
              <Clock className={metaIcon} aria-hidden />
              <span>{COMPANY.hours}</span>
            </p>
          </div>

          {/* Contatti */}
          <div className="space-y-0 text-sm leading-relaxed text-foreground-muted lg:col-span-3">
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
              <span className="flex flex-wrap items-center gap-x-1.5">
                <a href={telHref(COMPANY.phoneRo)} className="inline-flex min-h-11 items-center transition-colors hover:text-accent">
                  {COMPANY.phoneRo}
                </a>
                <span aria-hidden>·</span>
                <a href={telHref(COMPANY.phoneIt)} className="inline-flex min-h-11 items-center transition-colors hover:text-accent">
                  {COMPANY.phoneIt}
                </a>
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex min-h-11 items-center break-all transition-colors hover:text-accent"
              >
                {COMPANY.email}
              </a>
            </p>
            {EMAILS.filter(({ address }) => address.toLowerCase() !== COMPANY.email.toLowerCase()).map(({ key, address }) => (
              <p key={key} className="flex items-center gap-2">
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
                <a
                  href={`mailto:${address}`}
                  className="inline-flex min-h-11 items-center break-all transition-colors hover:text-accent"
                >
                  {address}
                </a>
              </p>
            ))}
          </div>

          {/* Founder / Co-founder */}
          <div className="md:col-span-2 lg:col-span-6">
            <p className="text-sm font-semibold text-foreground">
              {t("foundersTitle")}
            </p>
            <ul className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {FOUNDERS.map((person) => (
                <li key={person.key} className="border-l border-border pl-4">
                  <p className="flex items-center gap-2">
                    <UserRound className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
                    <span className="text-sm text-foreground-muted">
                      {tFounders(person.key)}
                    </span>
                  </p>
                  <p className="mt-1 text-sm font-medium normal-case text-foreground">
                    {person.name}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {person.phones.map((phone) => (
                      <li key={phone}>
                        <a
                          href={telHref(phone)}
                          className="inline-flex min-h-11 items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-accent"
                        >
                          <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden />
                          {phone}
                        </a>
                      </li>
                    ))}
                    {person.whatsapp && (
                      <li>
                        <a
                          href={waHref(person.whatsapp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-accent"
                        >
                          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
                          WhatsApp: {person.whatsapp}
                        </a>
                      </li>
                    )}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-core829 flex flex-col items-start justify-between gap-4 py-6 md:flex-row md:items-center">
          <p className="text-xs text-foreground-muted">
            {t("rights", { year })}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-0">
            <SimpleVersionToggle />
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-xs text-foreground-muted transition-colors hover:text-accent"
            >
              {t("privacy")}
            </Link>
            <Link
              href="/termini-di-servizio"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-xs text-foreground-muted transition-colors hover:text-accent"
            >
              {t("terms")}
            </Link>
            <Link
              href="/gdpr"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-xs text-foreground-muted transition-colors hover:text-accent"
            >
              {t("gdpr")}
            </Link>
            <Link
              href="/cookie-policy"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-xs text-foreground-muted transition-colors hover:text-accent"
            >
              {t("cookiePolicy")}
            </Link>
            <button
              type="button"
              onClick={openPreferences}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-xs text-foreground-muted transition-colors hover:text-accent"
            >
              {tCookies("footerManage")}
            </button>
          </div>
        </div>
      </div>
    </GlassScene>
    </footer>
  );
}
