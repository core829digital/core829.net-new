/**
 * Misure prese dal vivo sui mockup (nel browser del visitatore). Gli elementi da misurare sono marcati nel
 * markup dei mockup: data-text (testo), data-tap (area di tocco), data-cta (azione principale sopra la piega),
 * data-field (campo di un modulo), data-col (colonna di una tabella).
 */
export interface Measures {
  /** Contrasto minimo tra testo e sfondo effettivo (rapporto 1–21). */
  contrast: number;
  /** Lato più corto dell'area di tocco più piccola, in px CSS del mockup. */
  tap: number;
  /** Corpo del testo più piccolo, in px. */
  font: number;
  /** Azioni principali in competizione. */
  cta: number;
  fields: number;
  cols: number;
}

type RGBA = [number, number, number, number];

let probe: CanvasRenderingContext2D | null = null;
function toRgba(css: string): RGBA {
  if (!probe) {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    probe = c.getContext("2d", { willReadFrequently: true });
  }
  if (!probe) return [0, 0, 0, 1];
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = "#000";
  probe.fillStyle = css;
  probe.fillRect(0, 0, 1, 1);
  const d = probe.getImageData(0, 0, 1, 1).data;
  return [d[0], d[1], d[2], d[3] / 255];
}

/** Colore di sfondo effettivo: gli sfondi degli antenati composti fino alla radice del mockup (poi bianco). */
function backdrop(el: Element, root: Element): [number, number, number] {
  let r = 0, g = 0, b = 0, acc = 0;
  for (let n: Element | null = el; n && acc < 0.99; n = n === root ? null : n.parentElement) {
    const [cr, cg, cb, ca] = toRgba(getComputedStyle(n).backgroundColor);
    if (ca === 0) continue;
    const w = ca * (1 - acc);
    r += cr * w; g += cg * w; b += cb * w; acc += w;
  }
  const w = 1 - acc;
  return [r + 255 * w, g + 255 * w, b + 255 * w];
}

const lin = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = (c: number[]) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
export function contrastRatio(a: number[], b: number[]): number {
  const x = lum(a), y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

export function measure(root: HTMLElement): Measures {
  let contrast = 21;
  let font = Infinity;
  root.querySelectorAll<HTMLElement>("[data-text]").forEach((el) => {
    const cs = getComputedStyle(el);
    const fg = toRgba(cs.color);
    const bg = backdrop(el, root);
    // Testo con trasparenza: composto sullo sfondo.
    const text = [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3]));
    contrast = Math.min(contrast, contrastRatio(text, bg));
    font = Math.min(font, parseFloat(cs.fontSize));
  });
  let tap = Infinity;
  root.querySelectorAll<HTMLElement>("[data-tap]").forEach((el) => {
    // Le dimensioni di layout (offset*) non risentono della scala con cui il mockup è mostrato.
    tap = Math.min(tap, Math.min(el.offsetWidth, el.offsetHeight));
  });
  return {
    contrast: contrast === 21 ? 21 : Math.round(contrast * 10) / 10,
    tap: tap === Infinity ? 0 : Math.round(tap),
    font: font === Infinity ? 0 : Math.round(font * 10) / 10,
    cta: root.querySelectorAll("[data-cta]").length,
    fields: root.querySelectorAll("[data-field]").length,
    cols: root.querySelectorAll("[data-col]").length,
  };
}
