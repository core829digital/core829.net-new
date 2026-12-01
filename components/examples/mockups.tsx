"use client";

import type { CSSProperties, ReactNode } from "react";
import { useTranslations } from "next-intl";

/**
 * Mockup per il confronto prima/dopo. Sono pagine finte di un'azienda inventata, costruite apposta per mostrare gli
 * errori di design più comuni («Prima») e come li correggiamo («Dopo»). Dimensioni virtuali fisse: il contenitore le
 * scala per adattarle allo spazio. Non usare breakpoint responsive qui dentro: il layout dipende solo da `m` (telefono).
 *
 * Marcatori per le misure dal vivo (vedi measure.ts): data-text, data-tap, data-cta, data-field, data-col.
 * `data-goal` = bersaglio del test di clic; `data-pin` = ancora dei numeri di spiegazione.
 */
export type CaseId = "home" | "booking" | "dash";
export type Version = "before" | "after";
export type Device = "desktop" | "mobile";

export const VIRTUAL: Record<Device, { w: number; h: number }> = {
  desktop: { w: 1080, h: 640 },
  mobile: { w: 390, h: 780 },
};

type M = { m: boolean };
type Texts = Record<string, unknown>;

const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
const str = (v: unknown): string => (typeof v === "string" ? v : "");

const ACCENT = "#ff2743";

/** Icona di spunta decorativa (SVG inline: nessuna immagine da caricare). */
function Check({ size = 22, bg = ACCENT, fg = "#141416" }: { size?: number; bg?: string; fg?: string }) {
  return (
    <span aria-hidden style={{ width: size, height: size, borderRadius: 999, background: bg, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 12 12" fill="none" stroke={fg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 6.5l2.3 2.3L9.5 3.7" />
      </svg>
    </span>
  );
}

/** Mini grafico decorativo (andamento in crescita). */
function Spark({ w = 88, h = 28, d = "M2 22 L18 17 L32 19 L48 11 L64 13 L86 4" }: { w?: number; h?: number; d?: string }) {
  return (
    <svg aria-hidden width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" style={{ display: "block" }}>
      <path d={d} stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ═══════════════════════════ HOME ═══════════════════════════ */

function HomeBefore({ m, x }: M & { x: Texts }) {
  const before = x.before as Texts;
  const menu = arr<string>(before.menu);
  const ctas = arr<string>(before.ctas);
  const items = arr<string>(before.items);
  const palette = ["#4a78c2", "#3f9b57", "#d98a2b", "#c24a4a", "#7a7a7a"];
  return (
    <div style={{ fontFamily: "Verdana, Arial, sans-serif", background: "#f1eee3", color: "#555" }} className="h-full overflow-hidden">
      <div style={{ background: "#2b3a55", color: "#aab4c6", fontSize: 10, padding: "4px 12px" }} data-text>
        {str(before.top)}
      </div>
      <div style={{ background: "linear-gradient(#e8e3d2,#d6cfb8)", padding: "8px 12px", borderBottom: "1px solid #b9b199" }}>
        <div style={{ fontWeight: 700, fontSize: 18, color: "#6b7fa3", fontFamily: "Georgia, serif" }} data-text>
          {str(x.brand)}
        </div>
        <div className="mt-2 flex flex-wrap" style={{ gap: m ? "4px 10px" : "0 16px" }}>
          {menu.map((l) => (
            <span key={l} data-tap data-text style={{ fontSize: 11, color: "#8a97ad", display: "inline-block", lineHeight: "14px" }}>
              {l}
            </span>
          ))}
        </div>
      </div>
      <div style={{ background: "linear-gradient(120deg,#34425e,#4b5f86)", padding: m ? "18px 14px" : "34px 40px" }}>
        <div data-text style={{ color: "#8795b0", fontSize: m ? 20 : 30, fontFamily: "Georgia, serif", fontStyle: "italic" }}>
          {str(before.headline)}
        </div>
        <div data-text style={{ color: "#7886a3", fontSize: 12, marginTop: 8 }}>
          {str(before.sub)}
        </div>
        <div className="flex flex-wrap" style={{ gap: 8, marginTop: 16 }}>
          {ctas.map((c, i) => (
            <span
              key={c}
              data-cta
              data-tap
              data-text
              {...(i === 3 ? { "data-goal": "" } : {})}
              style={{ display: "inline-block", background: palette[i], color: "#dfe6f2", fontSize: 11, padding: "7px 10px", lineHeight: "14px", borderRadius: 2, cursor: "pointer" }}
            >
              {c}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 14, fontSize: 9, color: "#6a7894" }} data-text>
          ● ○ ○ ○ ○ &nbsp; {str(before.slide)}
        </div>
      </div>
      <div style={{ padding: m ? "10px 14px" : "14px 40px" }}>
        <div style={{ fontWeight: 700, fontSize: 12, color: "#8a8a8a" }} data-text>{str(before.news)}</div>
        <div className="mt-2 flex flex-wrap" style={{ gap: m ? "4px 12px" : "0 28px" }}>
          {items.map((it) => (
            <span key={it} data-tap data-text style={{ fontSize: 10, color: "#9a9a9a", display: "inline-block", lineHeight: "14px", textDecoration: "underline" }}>
              {it}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center" style={{ gap: 6, fontSize: 10, color: "#9a9a9a" }}>
          <span data-text>{str(before.follow)}</span>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} data-tap style={{ display: "inline-block", width: 14, height: 14, background: "#b8c2d6", borderRadius: 2 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function HomeAfter({ m, x }: M & { x: Texts }) {
  const after = x.after as Texts;
  const menu = arr<string>(after.menu);
  const proof = arr<{ t: string; d: string }>(after.proof);
  return (
    <div
      style={{ fontFamily: "Inter, system-ui, sans-serif", background: "radial-gradient(60% 55% at 88% 6%, rgba(255,39,67,0.13), rgba(248,248,248,0) 70%), #f8f8f8", color: "#141416", position: "relative" }}
      className="h-full overflow-hidden"
    >
      {!m && (
        <span aria-hidden style={{ position: "absolute", right: -70, top: 120, width: 420, height: 420, borderRadius: 999, border: "46px solid rgba(20,20,22,0.045)" }}>
          <span style={{ position: "absolute", left: -150, top: 90, width: 300, height: 300, borderRadius: 999, border: "46px solid rgba(255,39,67,0.10)" }} />
        </span>
      )}
      <div data-pin="nav" className="flex items-center justify-between" style={{ padding: m ? "10px 16px" : "14px 40px", minHeight: 72 }}>
        <span data-text style={{ fontWeight: 600, fontSize: 18, letterSpacing: "-0.02em" }}>{str(x.brand)}</span>
        <div className="flex items-center" style={{ gap: m ? 0 : 8 }}>
          {!m &&
            menu.map((l) => (
              <span key={l} data-tap data-text className="inline-flex items-center" style={{ fontSize: 15, minHeight: 44, padding: "0 12px", color: "#141416" }}>
                {l}
              </span>
            ))}
          <span data-tap data-text className="inline-flex items-center justify-center" style={{ fontSize: 15, fontWeight: 600, minHeight: 44, padding: "0 20px", borderRadius: 999, background: "#141416", color: "#f8f8f8" }}>
            {str(after.navCta)}
          </span>
        </div>
      </div>
      <div style={{ padding: m ? "28px 20px 24px" : "56px 40px 40px" }}>
        <p data-text style={{ fontSize: 14, color: "#58585d", fontWeight: 500, letterSpacing: "0.02em", display: "flex", alignItems: "center", gap: 8 }}>
          <span aria-hidden style={{ width: 8, height: 8, borderRadius: 999, background: ACCENT, display: "inline-block" }} />
          {str(after.kicker)}
        </p>
        <h3 data-pin="headline" data-text style={{ fontSize: m ? 32 : 52, lineHeight: 1.08, fontWeight: 600, letterSpacing: "-0.03em", marginTop: 12, maxWidth: 760, display: "inline-block" }}>
          {str(after.headline)}
        </h3>
        <p data-text style={{ fontSize: m ? 16 : 19, lineHeight: 1.55, color: "#58585d", marginTop: 16, maxWidth: 620 }}>{str(after.sub)}</p>
        <div className="flex flex-wrap items-center" style={{ gap: 12, marginTop: 28 }}>
          <span data-pin="cta" data-cta data-tap data-text data-goal className="inline-flex items-center justify-center" style={{ fontSize: 17, fontWeight: 600, minHeight: 56, padding: "0 32px", borderRadius: 999, background: ACCENT, color: "#141416", cursor: "pointer", gap: 10, boxShadow: "0 10px 24px -10px rgba(255,39,67,0.65)" }}>
            {str(after.cta)}
            <svg aria-hidden width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#141416" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
          </span>
          <span data-tap data-text className="inline-flex items-center" style={{ fontSize: 16, minHeight: 44, padding: "0 8px", textDecoration: "underline", textUnderlineOffset: 4 }}>
            {str(after.secondary)}
          </span>
        </div>
      </div>
      <div data-pin="proof" className="grid" style={{ gridTemplateColumns: m ? "1fr" : "repeat(3, 1fr)", gap: 12, padding: m ? "0 20px" : "0 40px" }}>
        {proof.slice(0, m ? 2 : 3).map((p) => (
          <div key={p.t} className="flex items-start" style={{ background: "#ffffff", border: "1px solid #e2e2e4", borderRadius: 20, padding: m ? "14px 16px" : "20px 22px", gap: 14, boxShadow: "0 18px 36px -26px rgba(20,20,22,0.35)", position: "relative" }}>
            <Check />
            <div>
              <div data-text style={{ fontSize: 17, fontWeight: 600 }}>{p.t}</div>
              <div data-text style={{ fontSize: 15, color: "#58585d", marginTop: 4, lineHeight: 1.5 }}>{p.d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════ BOOKING ═══════════════════════════ */

function BookingBefore({ m, x }: M & { x: Texts }) {
  const b = x.before as Texts;
  const fields = arr<string>(b.fields);
  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#e9ebf0" }} className="h-full overflow-hidden">
      <div style={{ background: "#fff", margin: m ? 8 : "16px 90px", padding: m ? 12 : 24, border: "1px solid #c9ccd6" }}>
        <div data-text style={{ fontWeight: 700, fontSize: 15, color: "#3a4a78" }}>{str(b.title)}</div>
        <div data-text style={{ fontSize: 10, color: "#aaaaaa", margin: "6px 0 12px" }}>{str(b.intro)}</div>
        <div className="grid" style={{ gridTemplateColumns: m ? "1fr" : "1fr 1fr", gap: m ? 4 : "8px 14px" }}>
          {fields.slice(0, m ? 8 : 12).map((f) => (
            <div key={f} data-field data-tap style={{ border: "1px solid #c5c8d2", height: 24, padding: "4px 6px", fontSize: 11, color: "#b4b4b4", background: "#fafafa" }}>
              <span data-text>{f}</span>
            </div>
          ))}
        </div>
        <div className="flex items-start" style={{ gap: 6, marginTop: 12 }}>
          <span data-tap style={{ width: 12, height: 12, border: "1px solid #999", display: "inline-block", marginTop: 1 }} />
          <span data-text style={{ fontSize: 10, color: "#aaa" }}>{str(b.privacy)}</span>
        </div>
        <div className="mt-3">
          <span data-cta data-tap data-goal data-text style={{ display: "inline-block", background: "#6d86b5", color: "#e6ecf7", fontSize: 11, padding: "6px 16px", lineHeight: "14px", cursor: "pointer" }}>
            {str(b.submit)}
          </span>
        </div>
        <div data-text style={{ fontSize: 9, color: "#bbb", marginTop: 10 }}>{str(b.legal)}</div>
      </div>
    </div>
  );
}

function BookingAfter({ m, x }: M & { x: Texts }) {
  const a = x.after as Texts;
  const steps = arr<string>(a.steps);
  const days = arr<string>(a.days);
  const times = arr<string>(a.times);
  const chip = (on: boolean): CSSProperties => ({
    minHeight: 48,
    padding: "0 18px",
    borderRadius: 999,
    fontSize: 16,
    fontWeight: 500,
    border: on ? "2px solid #141416" : "1px solid #c8c8cb",
    background: on ? "#141416" : "#ffffff",
    color: on ? "#f8f8f8" : "#141416",
  });
  const input: CSSProperties = { minHeight: 48, border: "1px solid #8a8a90", borderRadius: 14, background: "#fff", padding: "0 14px", fontSize: 16, color: "#58585d" };
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f8f8f8", color: "#141416" }} className="h-full overflow-hidden">
      <div style={{ margin: m ? "14px 12px" : "20px auto", maxWidth: 640, background: "#fff", border: "1px solid #e2e2e4", borderRadius: 28, padding: m ? "20px 18px" : "28px 36px", boxShadow: "0 30px 60px -40px rgba(20,20,22,0.45)" }}>
        <h3 data-text style={{ fontSize: m ? 24 : 28, fontWeight: 600, letterSpacing: "-0.02em" }}>{str(a.title)}</h3>
        <div aria-hidden className="flex" style={{ gap: 6, marginTop: 14 }}>
          {steps.map((s, i) => (
            <span key={s} style={{ height: 6, flex: 1, borderRadius: 999, background: i === 0 ? ACCENT : "#e2e2e4" }} />
          ))}
        </div>
        <ol className="flex" style={{ gap: m ? 10 : 18, marginTop: 10 }}>
          {steps.map((s, i) => (
            <li key={s} data-text style={{ fontSize: 14, color: i === 0 ? "#141416" : "#58585d", fontWeight: i === 0 ? 600 : 400 }}>
              {i + 1} · {s}
            </li>
          ))}
        </ol>
        <div style={{ marginTop: 16 }}>
          <div data-pin="labels" data-text style={{ fontSize: 14, fontWeight: 600, marginBottom: 6, display: "inline-block" }}>{str(a.dayLabel)}</div>
          <div data-pin="chips" className="flex flex-wrap" style={{ gap: 8 }}>
            {days.slice(0, m ? 3 : 4).map((d, i) => (
              <span key={d} data-tap data-text className="inline-flex items-center" style={{ ...chip(i === 1), gap: 8 }}>{i === 1 && <Check size={20} bg={ACCENT} />}{d}</span>
            ))}
          </div>
          <div data-text style={{ fontSize: 14, fontWeight: 600, margin: "12px 0 6px" }}>{str(a.timeLabel)}</div>
          <div className="flex flex-wrap" style={{ gap: 8 }}>
            {times.map((tm, i) => (
              <span key={tm} data-tap data-text className="inline-flex items-center" style={{ ...chip(i === 0), gap: 8 }}>{i === 0 && <Check size={20} bg={ACCENT} />}{tm}</span>
            ))}
          </div>
        </div>
        <div className="grid" style={{ gridTemplateColumns: m ? "1fr" : "1fr 1fr", gap: 12, marginTop: 14 }}>
          {[str(a.nameLabel), str(a.emailLabel)].map((l) => (
            <div key={l}>
              <div data-text style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{l}</div>
              <div data-field data-tap style={input}><span className="flex h-12 items-center" data-text>{l === str(a.emailLabel) ? "nome@azienda.it" : "Marco Rossi"}</span></div>
            </div>
          ))}
        </div>
        <label data-tap className="flex items-center" style={{ gap: 10, marginTop: 8, minHeight: 44 }}>
          <span style={{ width: 24, height: 24, border: "2px solid #141416", borderRadius: 7, display: "inline-block", flexShrink: 0 }} />
          <span data-text style={{ fontSize: 14, color: "#58585d" }}>{str(a.consent)}</span>
        </label>
        <div style={{ marginTop: 16 }}>
          <span data-pin="button" data-cta data-tap data-goal data-text className="flex items-center justify-center" style={{ minHeight: 56, borderRadius: 999, background: ACCENT, color: "#141416", fontSize: 17, fontWeight: 600, cursor: "pointer", width: m ? "100%" : 320, boxShadow: "0 10px 24px -10px rgba(255,39,67,0.65)" }}>
            {str(a.submit)}
          </span>
        </div>
        <p data-pin="reassure" data-text style={{ fontSize: 14, color: "#58585d", marginTop: 10, display: "inline-block" }}>{str(a.reassure)}</p>
      </div>
    </div>
  );
}

/* ═══════════════════════════ DASHBOARD ═══════════════════════════ */

function DashBefore({ m, x }: M & { x: Texts }) {
  const b = x.before as Texts;
  const tabs = arr<string>(b.tabs);
  const cols = arr<string>(b.cols);
  const rows = arr<string[]>(b.rows);
  const statusColor = ["#9acd9a", "#d9c07a", "#a0a0e0", "#9acd9a", "#d99a9a"];
  const shownCols = m ? [0, 1, 3, 8] : cols.map((_, i) => i);
  return (
    <div style={{ fontFamily: "Tahoma, Arial, sans-serif", background: "#eef0f4" }} className="h-full overflow-hidden">
      <div style={{ background: "#3c4f78", padding: "6px 10px", fontSize: 11, color: "#aeb9d2" }} data-text>
        {str(x.brand)}
      </div>
      <div style={{ padding: m ? 6 : 12 }}>
        <div data-text style={{ fontWeight: 700, fontSize: 13, color: "#667" }}>{str(b.title)}</div>
        <div className="flex" style={{ gap: 2, margin: "6px 0" }}>
          {tabs.map((t) => (
            <span key={t} data-tap data-text style={{ fontSize: 10, background: "#d5d9e4", color: "#8a94ad", padding: "3px 8px", display: "inline-block", lineHeight: "12px" }}>{t}</span>
          ))}
        </div>
        <div style={{ overflow: "hidden" }}>
          <table style={{ borderCollapse: "collapse", width: "100%", background: "#fff" }}>
            <thead>
              <tr>
                {shownCols.map((ci) => (
                  <th key={ci} data-col data-text style={{ fontSize: 9, textAlign: "left", color: "#9aa", background: "#f0f1f5", padding: "3px 4px", border: "1px solid #dde" }}>{cols[ci]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={r[0]}>
                  {shownCols.map((ci) => {
                    const last = ci === cols.length - 1;
                    return (
                      <td key={ci} style={{ fontSize: 10, color: ci === 3 ? statusColor[ri] : "#99a", padding: "2px 4px", border: "1px solid #e6e6ee", height: 22 }}>
                        {last ? (
                          <span className="flex items-center" style={{ gap: 3 }}>
                            <span data-tap data-text style={{ display: "inline-block", fontSize: 10, lineHeight: "12px", width: 22, height: 14 }}>{r[8]}</span>
                            {ri === 1 && (
                              <span data-tap data-cta data-goal data-text style={{ display: "inline-block", width: 16, height: 16, background: "#a9d3a9", color: "#e9f6e9", fontSize: 10, lineHeight: "16px", textAlign: "center", cursor: "pointer" }}>
                                {str(b.approve)}
                              </span>
                            )}
                          </span>
                        ) : (
                          <span data-text>{r[ci]}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function DashAfter({ m, x }: M & { x: Texts }) {
  const a = x.after as Texts;
  const stats = arr<{ n: string; l: string }>(a.stats);
  const items = arr<{ t: string; s: string; k: string }>(a.items);
  const chipStyle = (k: string): CSSProperties =>
    k === "review"
      ? { background: "#ffe3e7", color: "#7a0f20" }
      : k === "done"
        ? { background: "#dff3e4", color: "#14532d" }
        : { background: "#e7e7ea", color: "#141416" };
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f8f8f8", color: "#141416" }} className="h-full overflow-hidden">
      <div style={{ padding: m ? "18px 16px 8px" : "28px 40px 10px" }}>
        <h3 data-text style={{ fontSize: m ? 26 : 32, fontWeight: 600, letterSpacing: "-0.02em" }}>{str(a.hello)}</h3>
        <p data-text style={{ fontSize: 16, color: "#58585d", marginTop: 4 }}>{str(a.sub)}</p>
      </div>
      <div data-pin="summary" className="grid" style={{ gridTemplateColumns: m ? "repeat(3, 1fr)" : "repeat(3, 1fr)", gap: m ? 8 : 14, padding: m ? "8px 16px" : "10px 40px" }}>
        {stats.map((s) => (
          <div key={s.l} style={{ background: "#fff", border: "1px solid #e2e2e4", borderRadius: 20, padding: m ? "12px 10px" : "18px 20px" }}>
            <div className="flex items-end justify-between" style={{ gap: 8 }}>
              <div data-text style={{ fontSize: m ? 22 : 34, fontWeight: 600, letterSpacing: "-0.02em" }}>{s.n}</div>
              {!m && <Spark />}
            </div>
            <div data-text style={{ fontSize: m ? 14 : 15, color: "#58585d", marginTop: 2, lineHeight: 1.3 }}>{s.l}</div>
          </div>
        ))}
      </div>
      <div data-pin="density" style={{ padding: m ? "8px 16px" : "8px 40px", display: "block" }}>
        <div data-text style={{ fontSize: 17, fontWeight: 600, margin: "6px 0 10px" }}>{str(a.listTitle)}</div>
        <div style={{ display: "grid", gap: 10 }}>
          {items.map((it, idx) => (
            <div key={it.t} className="flex flex-wrap items-center justify-between" style={{ background: "#fff", border: "1px solid #e2e2e4", borderRadius: 20, padding: m ? "10px 14px" : "12px 20px", gap: 8 }}>
              <div className="flex items-center" style={{ gap: 12 }}>
                <span aria-hidden style={{ width: 36, height: 36, borderRadius: 999, background: idx % 2 ? "#141416" : "#e7e7ea", color: idx % 2 ? "#f8f8f8" : "#141416", fontSize: 15, fontWeight: 600, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{it.t.charAt(0)}</span>
                <span {...(idx === 0 ? { "data-col": "" } : {})} data-text style={{ fontSize: 17, fontWeight: 600 }}>{it.t}</span>
                <span {...(it.k === "review" ? { "data-pin": "status" } : {})} {...(idx === 0 ? { "data-col": "" } : {})} data-text style={{ fontSize: 14, fontWeight: 600, padding: "4px 12px", borderRadius: 999, ...chipStyle(it.k) }}>{it.s}</span>
              </div>
              {it.k === "review" ? (
                <span data-pin="action" data-cta data-tap data-goal data-text className="inline-flex items-center justify-center" style={{ minHeight: 48, padding: "0 22px", borderRadius: 999, background: ACCENT, color: "#141416", fontSize: 16, fontWeight: 600, cursor: "pointer", boxShadow: "0 10px 24px -10px rgba(255,39,67,0.65)" }}>
                  {str(a.approve)}
                </span>
              ) : (
                <span {...(idx === 0 ? { "data-col": "" } : {})} data-tap data-text className="inline-flex items-center" style={{ minHeight: 44, padding: "0 12px", fontSize: 15, textDecoration: "underline", textUnderlineOffset: 4 }}>{str(a.details)}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════ selettore ═══════════════════════════ */

export default function Mockup({ caseId, version, device }: { caseId: CaseId; version: Version; device: Device }) {
  const t = useTranslations("examples");
  const m = device === "mobile";
  const x = (t.raw(`cases.${caseId}.m`) ?? {}) as Texts;
  let node: ReactNode;
  if (caseId === "home") node = version === "before" ? <HomeBefore m={m} x={x} /> : <HomeAfter m={m} x={x} />;
  else if (caseId === "booking") node = version === "before" ? <BookingBefore m={m} x={x} /> : <BookingAfter m={m} x={x} />;
  else node = version === "before" ? <DashBefore m={m} x={x} /> : <DashAfter m={m} x={x} />;
  return <>{node}</>;
}
