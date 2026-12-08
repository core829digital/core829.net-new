"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ChevronDown, LogIn } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { GlassScene } from "@/components/ui/LiquidGlass";
import { GLASS } from "@/lib/glass";
import { tunnelNav } from "@/lib/tunnelNav";
import { useGoToSection } from "@/lib/useGoToSection";
import { Button } from "@/components/ui/Button";
import { CYBER_URL, ECOMMERCE_URL, PORTAL_URL, SERVICES_META, designUrl, subsiteUrl } from "@/lib/constants";
import LanguageSwitcher from "./LanguageSwitcher";
import { SocialLinks } from "@/components/SocialIcons";
import { bookingUrl } from "@/lib/booking";

/**
 * Navbar sticky con hide-on-scroll-down / show-on-scroll-up.
 * Desktop: link "E-commerce" (reparto con sito proprio, per primo), "Cybersecurity", "Design" e "Custom Servers" a sé stanti (frame nero-platino, fuori dal
 * dropdown Servizi: è un dipartimento con brand proprio) + dropdown "Servizi"
 * per le altre pagine. Mobile: full-screen overlay con sottomenu espandibili.
 */
export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const tServices = useTranslations("solution.services");
  const serverIndex = SERVICES_META.findIndex((s) => s.key === "server");
  const serverMeta = SERVICES_META[serverIndex];
  const dropdownServices = SERVICES_META.map((s, i) => ({
    key: s.key,
    label: tServices(`${i}.title`),
    href: `/servizi/${s.key}`,
  })).filter((s) => s.key !== "server");
  // Desktop: tra 1280 e 1439 px la voce Server passa dentro «Servizi» (la capsula non ha spazio per tutte le voci in ogni lingua).
  const desktopServices = serverMeta.hidden
    ? dropdownServices
    : [
        {
          key: serverMeta.key,
          label: tServices(`${serverIndex}.title`),
          href: `/servizi/${serverMeta.key}`,
          className: "min-[1440px]:hidden",
        },
        ...dropdownServices,
      ];
  const resourceItems = [
    { key: "blog", label: t("blog"), href: "/blog" },
    { key: "examples", label: t("examples"), href: "/esempi" },
    { key: "newsletter", label: t("newsletter"), href: "/newsletter" },
    { key: "careers", label: t("careers"), href: "/careers" },
  ];
  const [menuOpen, setMenuOpen] = useState(false);
  const goToSection = useGoToSection();
  const router = useRouter();
  const pathname = usePathname();
  const onHome = pathname === "/";
  // Home in modalità tunnel = fondo scuro; in modalità piatta (versione semplice, riduci animazioni) la pagina è chiara.
  const [flat, setFlat] = useState(false);
  useEffect(() => {
    const read = () => setFlat(document.documentElement.dataset.stage === "flat");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-stage"] });
    return () => mo.disconnect();
  }, []);
  const past = useSyncExternalStore(tunnelNav.subscribe, tunnelNav.getPast, tunnelNav.getServerPast);
  const dark = onHome && !flat && !past;
  // Nella home a tunnel la barra è un elemento `glass` della scena del tunnel (stesso sfondo animato dietro e nel vetro).
  const tunnelSlot = useSyncExternalStore(tunnelNav.subscribe, tunnelNav.getSnapshot, tunnelNav.getServerSnapshot);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.__lenis?.stop?.();
    } else {
      document.body.style.overflow = "";
      window.__lenis?.start?.();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const goTo = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith("#")) {
      setTimeout(() => goToSection(href), 60);
      return;
    }
    // Link verso un altro dominio (es. reparto e-commerce): navigazione normale del browser.
    if (/^https?:\/\//.test(href)) {
      window.location.assign(href);
      return;
    }
    router.push(href);
  };

  const pillCta =
    "h-11 whitespace-nowrap px-4 font-mono text-[10px] uppercase tracking-[0.08em] 2xl:px-5";

  const pill = (
        <div {...GLASS} className="glass-bar relative flex h-14 w-full items-center justify-between gap-1 rounded-full pl-4 pr-1.5 xl:w-auto xl:justify-start xl:pl-3">

          {/* Logo → home */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-11 min-w-11 shrink-0 items-center justify-center px-2 xl:px-4"
            aria-label="CORE829"
          >
            <Image
              src="/brand/symbol-black.svg"
              alt="CORE829"
              width={61}
              height={41}
              priority
              unoptimized
              className="logo-on-light h-7 w-auto"
            />
            <Image
              src="/brand/symbol-white.svg"
              alt=""
              aria-hidden
              width={61}
              height={41}
              priority
              unoptimized
              className="logo-on-dark h-7 w-auto"
            />
          </Link>

          {/* Navigazione desktop (≥1280) */}
          <nav className="hidden items-center xl:flex" aria-label="Main">
            <NavLink href={subsiteUrl(ECOMMERCE_URL, locale)} marker>
              {t("ecommerce")}
            </NavLink>
            <NavLink href={subsiteUrl(CYBER_URL, locale)} marker>
              {t("cybersecurity")}
            </NavLink>
            <NavLink href={designUrl(locale)} marker>
              {t("design")}
            </NavLink>
            {!serverMeta.hidden && (
              <NavLink href={`/servizi/${serverMeta.key}`} marker className="hidden min-[1440px]:flex">
                {tServices(`${serverIndex}.title`)}
              </NavLink>
            )}

            <DesktopDropdown
              label={t("services")}
              href="/servizi"
              items={desktopServices}
            />

            <NavLink href="/prezzi">{t("pricing")}</NavLink>
            {/* Risorse: blog, esempi prima/dopo, newsletter e «Lavora con noi» in una sola voce (la barra non ha spazio per tutte le voci in ogni lingua) */}
            <DesktopDropdown label={t("resources")} items={resourceItems} />
            <NavLink href="/contatti">{t("contact")}</NavLink>
          </nav>

          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <div className="hidden items-center gap-1 pl-1 xl:flex">
              <Button
                href={PORTAL_URL}
                target="_self"
                variant="ghost"
                className={`${pillCta} !px-3 2xl:!px-5`}
              >
                <LogIn aria-hidden className="h-3.5 w-3.5" />
                {/* Tra 1280 e 1535 px solo l'icona (la capsula e' stretta); l'etichetta resta per gli screen reader. */}
                <span className="sr-only 2xl:not-sr-only">{t("clientArea")}</span>
              </Button>
              <Button
                href={bookingUrl(locale)}
                variant="secondary"
                className={pillCta}
              >
                {t("bookCta")}
              </Button>
              <Button
                href="mailto:sales@core829.net"
                variant="primary"
                className={pillCta}
              >
                {t("cta")}
              </Button>
            </div>

            {/* Toggle menu mobile/tablet */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Menu"
              className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/5 hover:text-accent active:bg-foreground/10 xl:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
  );

  const headerClass =
    "nav-root fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6";
  const header = tunnelSlot ? (
    <header data-dark="" className={headerClass}>
      {pill}
    </header>
  ) : (
    <header data-dark={dark ? "" : undefined} className={headerClass}>
      <GlassScene
        className={cn("nav-scene h-14 w-full rounded-full xl:w-auto", !dark && "glass-light")}
        backdrop={dark ? "/brand/glass-flat-dark.png" : "/brand/glass-flat-light.png"}
        lazy={false}
      >
        {pill}
      </GlassScene>
    </header>
  );

  return (
    <>
      {tunnelSlot ? createPortal(header, tunnelSlot) : header}

      {/* Menu a tutto schermo (mobile/tablet) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="scroll-core829 fixed inset-x-0 top-0 z-40 flex flex-col overflow-y-auto bg-background pb-[max(env(safe-area-inset-bottom),1.5rem)] pt-[calc(env(safe-area-inset-top)+5.5rem)] xl:hidden"
            style={{
              backgroundColor: "var(--color-background)",
              height: "var(--vvh, 100dvh)",
              touchAction: "pan-y",
            }}
          >
            <MobileNav
              nav={[
                { key: "ecommerce", label: t("ecommerce"), href: subsiteUrl(ECOMMERCE_URL, locale) },
                { key: "cybersecurity", label: t("cybersecurity"), href: subsiteUrl(CYBER_URL, locale) },
                { key: "design", label: t("design"), href: designUrl(locale) },
                ...(serverMeta.hidden
                  ? []
                  : [
                      {
                        key: "server",
                        label: tServices(`${serverIndex}.title`),
                        href: `/servizi/${serverMeta.key}`,
                      },
                    ]),
                {
                  key: "services",
                  label: t("services"),
                  children: dropdownServices,
                },
                { key: "pricing", label: t("pricing"), href: "/prezzi" },
                { key: "resources", label: t("resources"), children: resourceItems },
                { key: "contact", label: t("contact"), href: "/contatti" },
              ]}
              onNavigate={goTo}
            />
            <div className="px-5 pb-8 sm:px-8">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.35 }}
                className="space-y-6 pt-8 md:grid md:grid-cols-2 md:gap-4 md:space-y-0"
              >
                <Button
                  href={PORTAL_URL}
                  target="_self"
                  variant="ghost"
                  className="w-full md:col-span-2"
                  onClick={() => setMenuOpen(false)}
                >
                  <LogIn aria-hidden className="h-4 w-4" />
                  {t("clientArea")}
                </Button>
                <Button
                  href={bookingUrl(locale)}
                  variant="secondary"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  {t("bookCta")}
                </Button>
                <Button
                  href="mailto:sales@core829.net"
                  variant="primary"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  {t("cta")}
                </Button>
                <div className="flex flex-wrap gap-3 md:col-span-2">
                  <SocialLinks />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const navItemCls =
  "flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-foreground-muted transition-colors duration-300 hover:text-accent";

function NavLink({
  href,
  children,
  marker = false,
  wideOnly = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  marker?: boolean;
  /** Visibile solo da 1536px (2xl). */
  wideOnly?: boolean;
  className?: string;
}) {
  const goToSection = useGoToSection();
  const handleClick = (e: React.MouseEvent) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      goToSection(href);
    }
  };
  return (
    <a href={href} onClick={handleClick} className={cn(navItemCls, wideOnly && "hidden 2xl:flex", className)}>
      {marker && (
        <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-foreground" />
      )}
      {children}
    </a>
  );
}

function DesktopDropdown({
  label,
  items,
  href,
}: {
  label: string;
  items: { key: string; label: string; href: string; className?: string }[];
  href?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div className="flex items-center">
        {href ? (
          <Link
            href={href}
            onClick={() => setOpen(false)}
            className={cn(navItemCls, "pr-1")}
            aria-haspopup="menu"
          >
            {label}
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={cn(navItemCls, "pr-1")}
            aria-haspopup="menu"
            aria-expanded={open}
          >
            {label}
          </button>
        )}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={`Apri menu ${label}`}
          aria-expanded={open}
          className="flex h-11 w-8 items-center justify-center rounded-full text-foreground-muted transition-colors hover:text-accent"
        >
          <ChevronDown
            className={cn("h-3 w-3 transition-transform duration-200", open && "rotate-180")}
          />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            role="menu"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="scroll-core829 glass-panel absolute left-0 top-full mt-3 max-h-[70dvh] w-64 rounded-3xl p-2"
          >
            {items.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "flex min-h-11 items-center rounded-2xl px-4 text-sm text-foreground-muted transition-colors duration-300 hover:bg-foreground/5 hover:text-accent active:bg-foreground/10",
                  item.className,
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface MobileNavItem {
  key: string;
  label: string;
  href?: string;
  children?: MobileNavItem[];
}

function MobileNav({
  nav,
  onNavigate,
}: {
  nav: MobileNavItem[];
  onNavigate: (href: string) => void;
}) {
  const [openSub, setOpenSub] = useState<string | null>(null);

  return (
    <nav className="flex flex-1 flex-col px-5 sm:px-8">
      {nav.map((item) => (
        <div key={item.key} className="border-b border-border">
          {item.children ? (
            <>
              <button
                type="button"
                onClick={() =>
                  setOpenSub(openSub === item.key ? null : item.key)
                }
                className="flex w-full items-baseline justify-between gap-4 py-4 text-left font-display text-2xl tracking-tight text-foreground transition-colors hover:text-accent sm:text-3xl"
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 transition-transform duration-200",
                    openSub === item.key && "rotate-180"
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {openSub === item.key && (
                  <motion.div
                    key="submenu"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden bg-background"
                  >
                    {item.children.map((child) => (
                      <a
                        key={child.key}
                        href={child.href!}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(child.href!);
                        }}
                        className="block border-t border-border py-3.5 pl-4 text-lg text-foreground-muted transition-colors hover:text-accent"
                      >
                        {child.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <a
              href={item.href!}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.href!);
              }}
              className="block py-4 font-display text-2xl tracking-tight text-foreground transition-colors hover:text-accent sm:text-3xl"
            >
              {item.label}
            </a>
          )}
        </div>
      ))}
    </nav>
  );
}
