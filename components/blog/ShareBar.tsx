"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Link2, Linkedin, Mail, Share2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

/** Condivisione: copia link, condivisione nativa (telefono), LinkedIn, email. L'URL è quello della pagina aperta. */
export default function ShareBar({ title }: { title: string }) {
  const t = useTranslations("blog");
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setUrl(window.location.href.split("#")[0]);
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard non disponibile: l'utente può copiare dalla barra degli indirizzi */
    }
  };

  const share = () => {
    void navigator.share({ title, url }).catch(() => undefined);
  };

  const enc = encodeURIComponent;
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("share")}>
      <Button type="button" variant="secondary" onClick={copy} className="!px-4 text-xs">
        {copied ? <Check className="h-4 w-4" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
        <span aria-live="polite">{copied ? t("copied") : t("copyLink")}</span>
      </Button>
      {canShare && (
        <Button type="button" variant="secondary" onClick={share} className="!px-4 text-xs">
          <Share2 className="h-4 w-4" aria-hidden />
          {t("shareNative")}
        </Button>
      )}
      <Button
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
        variant="secondary"
        className="!px-4 text-xs"
        aria-label={t("shareLinkedin")}
      >
        <Linkedin className="h-4 w-4" aria-hidden />
        LinkedIn
      </Button>
      <Button
        href={`mailto:?subject=${enc(title)}&body=${enc(url)}`}
        variant="secondary"
        className="!px-4 text-xs"
        aria-label={t("shareEmail")}
      >
        <Mail className="h-4 w-4" aria-hidden />
        Email
      </Button>
    </div>
  );
}
