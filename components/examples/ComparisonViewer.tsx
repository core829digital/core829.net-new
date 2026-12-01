"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronsLeftRight, Monitor, Smartphone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import Mockup, { type CaseId, type Device } from "./mockups";
import ScaledBox, { MockupBox } from "./ScaledBox";
import ClickTest from "./ClickTest";
import { measure, type Measures } from "./measure";

type Mode = "slider" | "side";
interface Pin {
  id: string;
  t: string;
  d: string;
}
type PinPos = Record<string, { x: number; y: number; w: number; h: number }>;

/** Posizione di un elemento dentro il mockup in px virtuali (non risente della scala). */
function offsetWithin(el: HTMLElement, root: HTMLElement) {
  let x = 0, y = 0;
  for (let n: HTMLElement | null = el; n && n !== root; n = n.offsetParent as HTMLElement | null) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string; icon?: React.ReactNode }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full border border-border bg-background p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors",
            value === o.value ? "bg-foreground text-background" : "text-foreground hover:bg-foreground/5"
          )}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Tabella delle misure prese dal vivo sui due mockup. */
function AuditTable({ caseId, before, after }: { caseId: CaseId; before?: Measures; after?: Measures }) {
  const t = useTranslations("examples");
  if (!before || !after) return null;
  const px = (n: number) => `${n} px`;
  const rows: { key: string; label: string; ref: string; b: string; a: string; bOk: boolean; aOk: boolean }[] = [
    { key: "contrast", label: t("mContrast"), ref: t("mContrastRef"), b: `${before.contrast}:1`, a: `${after.contrast}:1`, bOk: before.contrast >= 4.5, aOk: after.contrast >= 4.5 },
    { key: "tap", label: t("mTap"), ref: t("mTapRef"), b: px(before.tap), a: px(after.tap), bOk: before.tap >= 44, aOk: after.tap >= 44 },
    { key: "font", label: t("mFont"), ref: t("mFontRef"), b: px(before.font), a: px(after.font), bOk: before.font >= 14, aOk: after.font >= 14 },
  ];
  if (caseId === "home") rows.push({ key: "cta", label: t("mCta"), ref: t("mCtaRef"), b: String(before.cta), a: String(after.cta), bOk: before.cta === 1, aOk: after.cta === 1 });
  if (caseId === "booking") rows.push({ key: "fields", label: t("mFields"), ref: t("mFieldsRef"), b: String(before.fields), a: String(after.fields), bOk: before.fields <= 4, aOk: after.fields <= 4 });
  if (caseId === "dash") rows.push({ key: "cols", label: t("mCols"), ref: t("mColsRef"), b: String(before.cols), a: String(after.cols), bOk: before.cols <= 4, aOk: after.cols <= 4 });

  const cell = (v: string, ok: boolean) => (
    <td className="px-4 py-3">
      <span className="font-semibold tabular-nums">{v}</span>{" "}
      <span className={cn("ml-1 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", ok ? "bg-[#dff3e4] text-[#14532d]" : "bg-[#ffe3e7] text-[#7a0f20]")}>
        {ok ? t("pass") : t("fail")}
      </span>
    </td>
  );

  return (
    <section aria-labelledby={`audit-${caseId}`} className="rounded-3xl border border-border bg-background p-6 sm:p-8">
      <h3 id={`audit-${caseId}`} className="text-lg font-semibold tracking-tight">
        {t("auditTitle")}
      </h3>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground-muted">{t("auditHelp")}</p>
      <div className="mt-5 overflow-x-auto" role="region" aria-labelledby={`audit-${caseId}`} tabIndex={0}>
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-widest text-foreground-muted">
              <th scope="col" className="px-4 py-3 font-medium">{t("metric")}</th>
              <th scope="col" className="px-4 py-3 font-medium">{t("traditional")}</th>
              <th scope="col" className="px-4 py-3 font-medium">{t("core829")}</th>
              <th scope="col" className="px-4 py-3 font-medium">{t("threshold")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-medium">{r.label}</th>
                {cell(r.b, r.bOk)}
                {cell(r.a, r.aOk)}
                <td className="px-4 py-3 text-foreground-muted">{r.ref}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function ComparisonViewer({ caseId, embedded = false, index, total }: { caseId: CaseId; embedded?: boolean; index?: number; total?: number }) {
  const t = useTranslations("examples");
  const locale = useLocale();
  const uid = useId();
  const [device, setDevice] = useState<Device>("desktop");
  const [mode, setMode] = useState<Mode>("slider");
  const [pos, setPos] = useState(50);
  const [active, setActive] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [stageW, setStageW] = useState(0);
  const [measures, setMeasures] = useState<{ before?: Measures; after?: Measures }>({});
  const [pinPos, setPinPos] = useState<PinPos>({});
  const beforeRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const onScale = useCallback((s: number) => {
    setScale(s);
    setStageW(stageRef.current?.clientWidth ?? 0);
  }, []);
  const pins = (t.raw(`cases.${caseId}.pins`) as Pin[]) ?? [];

  // Su schermi stretti il mockup «computer» scalato diventerebbe illeggibile: parte direttamente la versione telefono.
  useEffect(() => {
    if (window.matchMedia("(max-width: 639px)").matches) setDevice("mobile");
  }, []);

  // Misure e posizione dei numeri: dopo ogni cambio di dispositivo/modalità/lingua e quando i caratteri sono pronti.
  useLayoutEffect(() => {
    let cancelled = false;
    const run = () => {
      if (cancelled || !beforeRef.current || !afterRef.current) return;
      setMeasures({ before: measure(beforeRef.current), after: measure(afterRef.current) });
      const next: PinPos = {};
      afterRef.current.querySelectorAll<HTMLElement>("[data-pin]").forEach((el) => {
        next[el.dataset.pin!] = offsetWithin(el, afterRef.current!);
      });
      setPinPos(next);
    };
    run();
    void document.fonts?.ready.then(run);
    return () => {
      cancelled = true;
    };
  }, [device, mode, locale, caseId]);

  const setFromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const box = stageRef.current?.getBoundingClientRect();
    if (!box || box.width === 0) return;
    setPos(Math.round(Math.min(100, Math.max(0, ((e.clientX - box.left) / box.width) * 100))));
  };
  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - step));
    else if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + step));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
  };

  const pinButtons = (
    <>
      {pins.map((p, i) => {
        const at = pinPos[p.id];
        if (!at) return null;
        const left = Math.min(Math.max((at.x + at.w) * scale - 6, 16), (device === "mobile" ? 390 : 1080) * scale - 16);
        const top = Math.max(at.y * scale + 6, 16);
        const on = active === p.id;
        // Nel cursore i numeri si riferiscono al «Dopo»: sopra la parte ancora coperta dal «Prima» restano visibili ma attenuati.
        const covered = mode === "slider" && stageW > 0 && (left / stageW) * 100 < pos;
        return (
          <button
            key={p.id}
            type="button"
            aria-label={t("pinLabel", { n: i + 1, title: p.t })}
            aria-pressed={on}
            onClick={() => setActive(on ? null : p.id)}
            style={{ left, top }}
            className={cn(
              covered && !on && "opacity-40",
              "absolute z-20 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-sm font-bold shadow-lg transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
              on ? "scale-125 bg-foreground text-background" : "bg-accent text-ink hover:scale-110"
            )}
          >
            {i + 1}
          </button>
        );
      })}
    </>
  );

  const label = (text: string, side: "left" | "right") => (
    <span className={cn("pointer-events-none absolute bottom-3 z-10 rounded-full bg-foreground/85 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-background", side === "left" ? "left-3" : "right-3")}>{text}</span>
  );

  const Title = embedded ? "p" : "h2";

  return (
    <section aria-labelledby={`${uid}-title`} className={cn(embedded ? "not-prose my-10 rounded-3xl border border-border bg-surface p-4 sm:p-6" : "")}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          {index && total && !embedded && <p className="kicker">{t("caseOf", { n: index, total })}</p>}
          <Title id={`${uid}-title`} className={cn("font-semibold tracking-tight", embedded ? "text-base" : "mt-2 text-2xl")}>
            {t(`cases.${caseId}.title`)}
          </Title>
          {!embedded && <p className="mt-2 max-w-3xl text-foreground-muted">{t(`cases.${caseId}.summary`)}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Segmented
            label={t("modeLabel")}
            value={mode}
            onChange={setMode}
            options={[
              { value: "slider", label: t("modeSlider"), icon: <ChevronsLeftRight aria-hidden className="h-4 w-4" /> },
              { value: "side", label: t("modeSide") },
            ]}
          />
          <Segmented
            label={t("deviceLabel")}
            value={device}
            onChange={setDevice}
            options={[
              { value: "desktop", label: t("desktop"), icon: <Monitor aria-hidden className="h-4 w-4" /> },
              { value: "mobile", label: t("mobile"), icon: <Smartphone aria-hidden className="h-4 w-4" /> },
            ]}
          />
        </div>
      </div>

      <div className={cn("mt-6 rounded-2xl border border-border bg-[#e8e8ea] p-3 sm:p-4", device === "mobile" && "flex justify-center")}>
        {mode === "slider" ? (
          <div ref={stageRef} className="relative overflow-hidden rounded-xl bg-background" style={{ width: device === "mobile" ? 390 : "100%", maxWidth: "100%" }}>
            <ScaledBox
              device={device}
              onScale={onScale}
              overlay={
                <>
                  {label(t("before"), "left")}
                  {label(t("after"), "right")}
                  {pinButtons}
                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label={t("sliderLabel")}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={pos}
                    aria-valuetext={`${t("before")} ${pos}% · ${t("after")} ${100 - pos}%`}
                    onKeyDown={onKey}
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      setFromPointer(e);
                    }}
                    onPointerMove={(e) => {
                      if (e.buttons) setFromPointer(e);
                    }}
                    style={{ touchAction: "pan-y" }}
                    className="group absolute inset-0 z-10 cursor-ew-resize focus-visible:outline-none"
                  >
                    <span aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(20,20,22,0.35)]" style={{ left: `${pos}%` }} />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-foreground text-background shadow-lg group-focus-visible:ring-4 group-focus-visible:ring-accent"
                      style={{ left: `${pos}%` }}
                    >
                      <ChevronsLeftRight className="h-5 w-5" />
                    </span>
                  </div>
                </>
              }
            >
              <MockupBox ref={beforeRef} device={device} style={{ position: "absolute", inset: 0 }}>
                <Mockup caseId={caseId} version="before" device={device} />
              </MockupBox>
              <MockupBox ref={afterRef} device={device} style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${pos}%)` }}>
                <Mockup caseId={caseId} version="after" device={device} />
              </MockupBox>
            </ScaledBox>
          </div>
        ) : (
          <div className={cn("grid gap-4", device === "desktop" ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1 sm:grid-cols-2")}>
            {(["before", "after"] as const).map((v) => (
              <figure key={v} className="min-w-0">
                <figcaption className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted">{v === "before" ? t("traditional") : t("core829")}</figcaption>
                <div className="relative overflow-hidden rounded-xl bg-background">
                  <ScaledBox device={device} onScale={v === "after" ? onScale : undefined} overlay={v === "after" ? pinButtons : undefined}>
                    <MockupBox ref={v === "before" ? beforeRef : afterRef} device={device}>
                      <Mockup caseId={caseId} version={v} device={device} />
                    </MockupBox>
                  </ScaledBox>
                </div>
              </figure>
            ))}
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-foreground-muted">{mode === "slider" ? t("sliderHelp") : ""}</p>

      <div className="mt-8">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground-muted">{t("pinsTitle")}</h3>
        <p className="mt-1 text-sm text-foreground-muted">{t("pinsHelp")}</p>
        <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {pins.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={active === p.id}
                onClick={() => setActive(active === p.id ? null : p.id)}
                className={cn(
                  "flex h-full w-full gap-4 rounded-2xl border p-4 text-left transition-colors",
                  active === p.id ? "border-foreground bg-background" : "border-border bg-background hover:border-foreground/50"
                )}
              >
                <span aria-hidden className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold", active === p.id ? "bg-foreground text-background" : "bg-accent text-ink")}>
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold tracking-tight">{p.t}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-foreground-muted">{p.d}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {embedded ? (
        <p className="mt-6">
          <Link href="/esempi" className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 hover:text-accent">
            {t("embedOpen")}
          </Link>
        </p>
      ) : (
        <div className="mt-10 space-y-8">
          <AuditTable caseId={caseId} before={measures.before} after={measures.after} />
          <ClickTest caseId={caseId} device={device} />
        </div>
      )}
    </section>
  );
}
