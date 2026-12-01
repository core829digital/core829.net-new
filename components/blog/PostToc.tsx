"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import type { Heading } from "@/lib/blog";
import { cn } from "@/lib/utils";

/** Indice dell'articolo con evidenziazione della sezione che si sta leggendo. */
export default function PostToc({ headings }: { headings: Heading[] }) {
  const t = useTranslations("blog");
  const [active, setActive] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    // La sezione attiva è l'ultimo titolo che ha superato una linea a ~25% dell'altezza della finestra.
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "0px 0px -70% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;
  return (
    <nav aria-label={t("toc")} className="text-sm">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground-muted">{t("toc")}</p>
      <ol className="mt-4 space-y-1 border-l border-border">
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? "pl-6" : "pl-3"}>
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pl-3 leading-snug transition-colors",
                active === h.id ? "border-accent text-foreground" : "border-transparent text-foreground-muted hover:text-foreground"
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
