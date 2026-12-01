"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { GLASS } from "@/lib/glass";
import { cn } from "@/lib/utils";

export interface IndexPost {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  dateLabel: string;
  readingMinutes: number;
}

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Elenco degli articoli con ricerca testuale e filtro per argomento (tutto lato client: nessuna richiesta al server). */
export default function BlogIndex({ posts }: { posts: IndexPost[] }) {
  const t = useTranslations("blog");
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const tags = useMemo(() => Array.from(new Set(posts.flatMap((p) => p.tags))).sort((a, b) => a.localeCompare(b)), [posts]);
  const shown = useMemo(() => {
    const q = norm(query.trim());
    return posts.filter((p) => (!tag || p.tags.includes(tag)) && (!q || norm(`${p.title} ${p.description} ${p.tags.join(" ")}`).includes(q)));
  }, [posts, query, tag]);
  const filtering = query.trim() !== "" || tag !== null;

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <label htmlFor="blog-search" className="sr-only">
            {t("searchLabel")}
          </label>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            autoComplete="off"
            className="min-h-11 w-full rounded-full border border-border bg-background py-3 pl-11 pr-5 text-sm text-foreground placeholder:text-foreground-muted/70 transition-colors focus:border-accent focus:outline-none"
          />
        </div>

        <div role="group" aria-label={t("tagsLabel")} className="flex flex-wrap gap-2">
          {[null, ...tags].map((name) => {
            const on = tag === name;
            return (
              <button
                key={name ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => setTag(name)}
                className={cn(
                  "min-h-11 rounded-full border px-4 text-xs font-medium transition-colors",
                  on ? "border-foreground bg-foreground text-background" : "border-border bg-background text-foreground hover:border-foreground"
                )}
              >
                {name ?? t("allTags")}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 flex items-center gap-3 text-sm text-foreground-muted" role="status" aria-live="polite">
        {t("results", { count: shown.length })}
        {filtering && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTag(null);
            }}
            className="inline-flex min-h-11 items-center gap-1 text-foreground underline underline-offset-4 hover:text-accent"
          >
            <X aria-hidden className="h-3.5 w-3.5" />
            {t("clear")}
          </button>
        )}
      </p>

      {shown.length === 0 ? (
        <p className="mt-10 max-w-xl text-foreground-muted">{t("noResults")}</p>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {shown.map((p, i) => (
            <li key={p.slug} className={cn(i === 0 && !filtering && "md:col-span-2")}>
              <Link
                {...GLASS}
                href={`/blog/${p.slug}`}
                className={cn(
                  "card-lift glass-card group flex h-full flex-col border border-border bg-background p-8",
                  i === 0 && !filtering && "md:p-10"
                )}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted">
                  {i === 0 && !filtering && <span className="text-accent">{t("featured")}</span>}
                  <span>{p.tags.join(" · ")}</span>
                </div>
                <h2 className={cn("mt-4 font-semibold tracking-tight", i === 0 && !filtering ? "text-2xl md:text-3xl" : "text-xl")}>{p.title}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-foreground-muted">{p.description}</p>
                <div className="mt-6 flex items-center justify-between text-sm text-foreground-muted">
                  <span>
                    {p.dateLabel} · {t("readMinutes", { min: p.readingMinutes })}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-foreground">
                    {t("readArticle")}
                    <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
