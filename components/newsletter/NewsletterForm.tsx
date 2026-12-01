"use client";

import { useId, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AlertCircle, MailCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { LEAD_EMAIL } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";
type ErrorKind = "generic" | "rate" | "invalid" | "config";

const inputClasses =
  "w-full rounded-full border border-border bg-background px-5 py-3 text-sm text-foreground placeholder:text-foreground-muted/60 transition-colors duration-300 focus:border-accent focus:outline-none";

/**
 * Modulo di iscrizione alla newsletter (double opt-in): l'iscrizione si completa solo dopo il clic nell'email di conferma.
 * `variant="compact"` per footer e fine articolo, `"card"` per la pagina dedicata.
 */
export default function NewsletterForm({
  variant = "card",
  source,
  className,
}: {
  variant?: "card" | "compact";
  /** Punto del sito da cui parte l'iscrizione (solo per capire cosa funziona; non viene inviato a terzi). */
  source?: string;
  className?: string;
}) {
  const t = useTranslations("newsletter");
  const locale = useLocale();
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<ErrorKind>("generic");
  const [email, setEmail] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
          locale,
          source,
        }),
      });
      if (res.ok) {
        setStatus("success");
        return;
      }
      const payload = (await res.json().catch(() => ({}))) as { error?: string };
      setError(
        payload.error === "rate_limited"
          ? "rate"
          : payload.error === "invalid_email"
            ? "invalid"
            : payload.error === "not_configured"
              ? "config"
              : "generic"
      );
    } catch {
      setError("generic");
    }
    setStatus("error");
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn("flex items-start gap-4 rounded-3xl border border-border bg-surface p-6", className)}
      >
        <MailCheck className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden />
        <div>
          <p className="font-semibold tracking-tight text-foreground">{t("successTitle")}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{t("successDesc", { email })}</p>
        </div>
      </div>
    );
  }

  const compact = variant === "compact";
  const emailId = `${uid}-email`;
  const consentId = `${uid}-consent`;

  return (
    <form onSubmit={submit} noValidate className={cn("relative", className)} aria-label={t("formLabel")}>
      {/* Honeypot: nascosto via CSS; i bot lo compilano. */}
      <div className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input type="text" id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <label htmlFor={emailId} className="text-xs font-semibold uppercase tracking-widest text-foreground-muted">
        {t("emailLabel")}
      </label>
      <div className={cn("mt-2 flex gap-3", compact ? "flex-col" : "flex-col sm:flex-row")}>
        <input
          id={emailId}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          maxLength={320}
          value={email}
          onChange={(ev) => setEmail(ev.target.value)}
          placeholder={t("emailPlaceholder")}
          aria-invalid={status === "error" && error === "invalid" ? true : undefined}
          aria-describedby={status === "error" ? `${uid}-error` : undefined}
          className={cn(inputClasses, "min-h-11 flex-1")}
        />
        <Button type="submit" variant="primary" loading={status === "submitting"} className="shrink-0">
          {status === "submitting" ? t("submitting") : t("submit")}
        </Button>
      </div>

      <div className="mt-4 flex items-start gap-3">
        <input
          id={consentId}
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#ff2743]"
        />
        <label htmlFor={consentId} className="text-xs leading-relaxed text-foreground-muted">
          {t.rich("consent", {
            privacy: (chunks) => (
              <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-accent">
                {chunks}
              </Link>
            ),
          })}
        </label>
      </div>

      {status === "error" && (
        <p id={`${uid}-error`} role="alert" className="mt-4 flex items-start gap-2 text-sm text-foreground">
          <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <span>
            {t(
              error === "rate"
                ? "errorRate"
                : error === "invalid"
                  ? "errorInvalid"
                  : error === "config"
                    ? "errorConfig"
                    : "errorGeneric"
            )}{" "}
            {(error === "config" || error === "generic") && (
              <a
                className="underline underline-offset-4 hover:text-accent"
                href={`mailto:${LEAD_EMAIL}?subject=${encodeURIComponent("Newsletter")}&body=${encodeURIComponent(email)}`}
              >
                {LEAD_EMAIL}
              </a>
            )}
          </span>
        </p>
      )}
    </form>
  );
}
