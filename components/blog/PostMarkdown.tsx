import { isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link } from "@/i18n/navigation";
import { slugify } from "@/lib/blog";
import ComparisonEmbed from "@/components/examples/ComparisonEmbed";

/** Testo semplice di un nodo React (per ricavare l'id di un titolo). */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function Heading({ level, children }: { level: 2 | 3; children?: ReactNode }) {
  const id = slugify(textOf(children));
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag id={id} className="group scroll-mt-28">
      {children}
      <a
        href={`#${id}`}
        aria-hidden
        tabIndex={-1}
        className="ml-2 inline-block !text-foreground-muted no-underline opacity-0 transition-opacity group-hover:opacity-100"
      >
        #
      </a>
    </Tag>
  );
}

const mdComponents = {
  h2: ({ children }: { children?: ReactNode }) => <Heading level={2}>{children}</Heading>,
  h3: ({ children }: { children?: ReactNode }) => <Heading level={3}>{children}</Heading>,
  a: ({ href = "", children }: { href?: string; children?: ReactNode }) =>
    href.startsWith("/") ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  table: ({ children }: { children?: ReactNode }) => (
    <div className="my-6 overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
};

/**
 * Corpo di un articolo: Markdown (GFM) con titoli ancorati e link interni nella lingua del visitatore. Il blocco
 * speciale ```compare``` (con l'id di un caso) inserisce un confronto prima/dopo interattivo: il testo viene
 * diviso in segmenti così l'elemento interattivo resta fuori dagli stili tipografici dell'articolo.
 */
export default function PostMarkdown({ source }: { source: string }) {
  // split con gruppo di cattura: [testo, id, testo, id, …]
  const parts = source.split(/```compare[ \t]*\r?\n\s*([a-z]+)\s*\r?\n```/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <ComparisonEmbed key={i} caseId={part} />
        ) : part.trim() ? (
          <div key={i} className="prose-core829">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
              {part}
            </ReactMarkdown>
          </div>
        ) : null
      )}
    </>
  );
}
