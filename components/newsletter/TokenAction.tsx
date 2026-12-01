"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";

type Mode = "confirm" | "unsubscribe";

/**
 * Pagina di azione con un solo pulsante (conferma o disiscrizione). L'azione parte dal clic (POST) e non dal solo
 * apertura del link: gli scanner antispam delle email aprono i link ma non cliccano i pulsanti.
 */
export default function TokenAction({ mode, token }: { mode: Mode; token: string }) {
  const t = useTranslations("newsletter");
  const [state, setState] = useState<"idle" | "working" | "done" | "error">(token ? "idle" : "error");

  const run = async () => {
    setState("working");
    try {
      const res = await fetch(`/api/newsletter/${mode === "confirm" ? "confirm" : "unsubscribe"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div role="status" aria-live="polite" className="flex items-start gap-4 rounded-3xl border border-border bg-surface p-8">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden />
        <div>
          <h1 className="text-xl font-semibold tracking-tight">{t(mode === "confirm" ? "confirmDone" : "unsubDone")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
            {t(mode === "confirm" ? "confirmDoneDesc" : "unsubDoneDesc")}
          </p>
          <Link href="/blog" className="mt-5 inline-flex text-sm font-medium underline underline-offset-4 hover:text-accent">
            {t("goBlog")}
          </Link>
        </div>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div role="alert" className="flex items-start gap-4 rounded-3xl border border-border bg-surface p-8">
        <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-accent" aria-hidden />
        <div>
          <h1 className="text-xl font-semibold tracking-tight">{t("invalidTitle")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{t("invalidDesc")}</p>
          <Link href="/newsletter" className="mt-5 inline-flex text-sm font-medium underline underline-offset-4 hover:text-accent">
            {t("tryAgain")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-border bg-surface p-8">
      <h1 className="text-xl font-semibold tracking-tight">{t(mode === "confirm" ? "confirmTitle" : "unsubTitle")}</h1>
      <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{t(mode === "confirm" ? "confirmDesc" : "unsubDesc")}</p>
      <Button
        type="button"
        variant={mode === "confirm" ? "primary" : "secondary"}
        loading={state === "working"}
        onClick={run}
        className="mt-6"
      >
        {t(mode === "confirm" ? "confirmButton" : "unsubButton")}
      </Button>
    </div>
  );
}
