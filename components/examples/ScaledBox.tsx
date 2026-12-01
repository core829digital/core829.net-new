"use client";

import { forwardRef, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { VIRTUAL, type Device } from "./mockups";

/**
 * Mostra un contenuto di dimensioni virtuali fisse (come un dispositivo vero) scalato per riempire la larghezza
 * disponibile. `onScale` comunica la scala (serve a posizionare i numeri sopra il mockup).
 */
export default function ScaledBox({
  device,
  children,
  onScale,
  className,
  overlay,
}: {
  device: Device;
  children: ReactNode;
  onScale?: (scale: number) => void;
  className?: string;
  /** Elementi non scalati sopra il mockup (numeri, maniglia del cursore). */
  overlay?: ReactNode;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const v = VIRTUAL[device];

  useLayoutEffect(() => {
    const el = outer.current;
    if (!el) return;
    const update = () => {
      // La scala riempie esattamente la larghezza dello stage (anche > 1): così il taglio del cursore, che è in %,
      // coincide con la maniglia e non restano strisce vuote ai lati.
      const w = el.getBoundingClientRect().width;
      const s = Math.max(0.2, w / v.w);
      setScale(s);
      onScale?.(s);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [v.w, onScale]);

  return (
    <div ref={outer} className={className} style={{ width: device === "mobile" ? Math.min(v.w, 9999) : "100%", maxWidth: "100%", height: v.h * scale, position: "relative" }}>
      <div style={{ width: v.w, height: v.h, transform: `scale(${scale})`, transformOrigin: "top left", position: "absolute", left: 0, top: 0 }}>{children}</div>
      {overlay}
    </div>
  );
}

/** Contenitore del mockup (dimensioni virtuali). Non interattivo e nascosto alle tecnologie assistive: è una dimostrazione. */
export const MockupBox = forwardRef<HTMLDivElement, { device: Device; interactive?: boolean; children: ReactNode; className?: string; style?: React.CSSProperties }>(
  function MockupBox({ device, interactive = false, children, className, style }, ref) {
    const v = VIRTUAL[device];
    return (
      <div
        ref={ref}
        aria-hidden="true"
        // `inert` toglie il mockup da focus, tecnologie assistive e verifiche automatiche: i difetti volutamente
        // mostrati nel «Prima» non sono difetti di questa pagina. Resta attivo solo nel test di clic.
        {...(interactive ? {} : { inert: true })}
        className={className}
        style={{ width: v.w, height: v.h, overflow: "hidden", position: "relative", ...style }}
      >
        {children}
      </div>
    );
  }
);

/** Stato di montaggio lato client: evita differenze tra server e client nelle misure. */
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}
