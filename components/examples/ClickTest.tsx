"use client";

import { useCallback, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Timer } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Mockup, { type CaseId, type Device, type Version } from "./mockups";
import ScaledBox, { MockupBox } from "./ScaledBox";

type Phase = "idle" | "ready" | "run" | "done";
interface Result {
  ms: number;
  miss: number;
}

/**
 * Test di clic: lo stesso compito su «Prima» e «Dopo» (in ordine casuale). Si misurano tempo e clic sbagliati.
 * Tutto resta nel browser: nessun dato viene inviato o salvato.
 */
export default function ClickTest({ caseId, device }: { caseId: CaseId; device: Device }) {
  const t = useTranslations("examples");
  const [phase, setPhase] = useState<Phase>("idle");
  const [order, setOrder] = useState<Version[]>(["before", "after"]);
  const [step, setStep] = useState(0);
  const [results, setResults] = useState<Partial<Record<Version, Result>>>({});
  const startedAt = useRef(0);
  const misses = useRef(0);

  const current = order[step];

  const start = () => {
    setOrder(Math.random() < 0.5 ? ["before", "after"] : ["after", "before"]);
    setResults({});
    setStep(0);
    setPhase("ready");
  };

  const go = () => {
    misses.current = 0;
    startedAt.current = performance.now();
    setPhase("run");
  };

  const onFrameClick = useCallback(
    (e: React.MouseEvent) => {
      if (phase !== "run") return;
      const hit = (e.target as HTMLElement).closest("[data-goal]");
      if (!hit) {
        misses.current += 1;
        return;
      }
      const ms = performance.now() - startedAt.current;
      setResults((r) => ({ ...r, [current]: { ms, miss: misses.current } }));
      if (step === 0) {
        setStep(1);
        setPhase("ready");
      } else {
        setPhase("done");
      }
    },
    [phase, current, step]
  );

  const sec = (ms: number) => (ms / 1000).toFixed(1);
  const b = results.before;
  const a = results.after;

  return (
    <section aria-labelledby="test-title" className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
      <h3 id="test-title" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
        <Timer aria-hidden className="h-5 w-5 text-accent" />
        {t("testTitle")}
      </h3>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground-muted">{t("testIntro")}</p>
      <p className="mt-4 text-sm">
        <span className="font-semibold">{t("testTask")}: </span>
        {t(`cases.${caseId}.task`)}
      </p>

      {phase === "idle" && (
        <Button type="button" variant="primary" onClick={start} className="mt-5">
          {t("testStart")}
        </Button>
      )}

      {(phase === "ready" || phase === "run") && (
        <div className="mt-6">
          <p className="mb-3 text-sm font-medium" role="status" aria-live="polite">
            {phase === "ready" ? t("testStep", { n: step + 1 }) : t("testRunning")}
          </p>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-background" onClick={onFrameClick}>
            <ScaledBox device={device} className="mx-auto">
              <MockupBox device={device} interactive>
                <Mockup caseId={caseId} version={current} device={device} />
              </MockupBox>
            </ScaledBox>
            {phase === "ready" && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/90 backdrop-blur-sm">
                <Button type="button" variant="primary" onClick={go}>
                  {t("testGo")}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {phase === "done" && b && a && (
        <div className="mt-6" role="status" aria-live="polite">
          <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground-muted">{t("testResultsTitle")}</h4>
          <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {([
              ["before", b],
              ["after", a],
            ] as const).map(([v, r]) => (
              <div key={v} className="rounded-2xl border border-border bg-background p-5">
                <dt className="text-sm font-semibold">{v === "before" ? t("traditional") : t("core829")}</dt>
                <dd className="mt-3 flex gap-8">
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-foreground-muted">{t("testTime")}</span>
                    <span className="text-2xl font-semibold tabular-nums">{t("seconds", { s: sec(r.ms) })}</span>
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-foreground-muted">{t("testMisses")}</span>
                    <span className="text-2xl font-semibold tabular-nums">{r.miss}</span>
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm leading-relaxed">
            {a.ms < b.ms && a.miss <= b.miss
              ? t("testVerdictFaster", { a: sec(a.ms), b: sec(b.ms) })
              : t("testVerdictSlower", { a: sec(a.ms), b: sec(b.ms) })}
          </p>
          <p className="mt-2 text-xs text-foreground-muted">{t("testCaveat")}</p>
          <Button type="button" variant="secondary" onClick={start} className="mt-5">
            {t("testAgain")}
          </Button>
        </div>
      )}
    </section>
  );
}
