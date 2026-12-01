import { promises as fs } from "node:fs";
import path from "node:path";
import { cache } from "react";

/**
 * Blog: gli articoli sono file Markdown in `content/blog/<id>.<lingua>.md` con un blocco di metadati in testa.
 * `id` collega le traduzioni dello stesso articolo; `slug` è l'indirizzo nella lingua dell'articolo.
 * Lingue con articoli propri: vedi BLOG_LOCALES. Le altre lingue del sito mostrano gli articoli inglesi.
 */
export const BLOG_LOCALES = ["it", "en", "ro", "fr", "de", "es", "nl", "pl"] as const;
export type BlogLocale = (typeof BLOG_LOCALES)[number];

export interface PostMeta {
  id: string;
  locale: BlogLocale;
  slug: string;
  title: string;
  description: string;
  /** Data di pubblicazione ISO (YYYY-MM-DD). */
  date: string;
  updated?: string;
  tags: string[];
  author: string;
  readingMinutes: number;
}

export interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface Post extends PostMeta {
  body: string;
  headings: Heading[];
}

const DIR = path.join(process.cwd(), "content", "blog");

export function isBlogLocale(siteLocale: string): siteLocale is BlogLocale {
  return (BLOG_LOCALES as readonly string[]).includes(siteLocale);
}

/** Lingua dei contenuti per una lingua del sito: se ha articoli propri quella, altrimenti l'inglese. */
export function contentLocale(siteLocale: string): BlogLocale {
  return isBlogLocale(siteLocale) ? siteLocale : "en";
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseValue(raw: string): string | string[] {
  const v = raw.trim();
  if (v.startsWith("[") && v.endsWith("]")) {
    return v
      .slice(1, -1)
      .split(",")
      .map((s) => s.trim().replace(/^["']|["']$/g, ""))
      .filter(Boolean);
  }
  return v.replace(/^["']|["']$/g, "");
}

function parseFile(file: string, source: string): Post {
  const m = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`[blog] ${file}: metadati mancanti`);
  const meta: Record<string, string | string[]> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = parseValue(line.slice(i + 1));
  }
  const [id, locale] = file.replace(/\.md$/, "").split(".");
  const need = (k: string) => {
    const v = meta[k];
    if (typeof v !== "string" || !v) throw new Error(`[blog] ${file}: campo "${k}" mancante`);
    return v;
  };
  const body = m[2].trim();
  const words = body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  const headings: Heading[] = [];
  let inCode = false;
  for (const line of body.split(/\r?\n/)) {
    if (line.startsWith("```")) inCode = !inCode;
    const h = !inCode && line.match(/^(#{2,3})\s+(.+?)\s*$/);
    if (h) headings.push({ level: h[1].length as 2 | 3, text: h[2].replace(/[*_`]/g, ""), id: slugify(h[2]) });
  }
  return {
    id,
    locale: locale as BlogLocale,
    slug: need("slug"),
    title: need("title"),
    description: need("description"),
    date: need("date"),
    updated: typeof meta.updated === "string" ? meta.updated : undefined,
    tags: Array.isArray(meta.tags) ? meta.tags : [],
    author: typeof meta.author === "string" ? meta.author : "CORE829",
    readingMinutes: Math.max(1, Math.round(words / 210)),
    body,
    headings,
  };
}

const loadAll = cache(async (): Promise<Post[]> => {
  let files: string[] = [];
  try {
    files = (await fs.readdir(DIR)).filter((f) => new RegExp(`^[a-z0-9-]+\\.(${BLOG_LOCALES.join("|")})\\.md$`).test(f));
  } catch {
    return [];
  }
  const posts = await Promise.all(files.map(async (f) => parseFile(f, await fs.readFile(path.join(DIR, f), "utf8"))));
  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
});

/** Articoli visibili in una lingua del sito, dal più recente. */
export async function getPosts(siteLocale: string): Promise<Post[]> {
  const loc = contentLocale(siteLocale);
  const all = await loadAll();
  const own = all.filter((p) => p.locale === loc);
  if (loc === "en") return own;
  // Un articolo non ancora tradotto in questa lingua resta raggiungibile nella versione inglese (mai un 404 né un buco nell'elenco).
  const have = new Set(own.map((p) => p.id));
  const fallback = all.filter((p) => p.locale === "en" && !have.has(p.id));
  return [...own, ...fallback].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export async function getPost(siteLocale: string, slug: string): Promise<Post | null> {
  return (await getPosts(siteLocale)).find((p) => p.slug === slug) ?? null;
}

/** La stessa pubblicazione nelle altre lingue con articoli propri (per hreflang). */
export async function getTranslations(id: string): Promise<Partial<Record<BlogLocale, Post>>> {
  const out: Partial<Record<BlogLocale, Post>> = {};
  for (const p of await loadAll()) if (p.id === id) out[p.locale] = p;
  return out;
}

export async function getAllPosts(): Promise<Post[]> {
  return loadAll();
}

/** Articoli correlati: più tag in comune, poi i più recenti. */
export async function getRelated(post: Post, limit = 3): Promise<Post[]> {
  const others = (await getPosts(post.locale)).filter((p) => p.id !== post.id);
  const score = (p: Post) => p.tags.filter((t) => post.tags.includes(t)).length;
  return others.sort((a, b) => score(b) - score(a) || (a.date < b.date ? 1 : -1)).slice(0, limit);
}
