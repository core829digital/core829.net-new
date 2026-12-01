"use client";

import ComparisonViewer from "./ComparisonViewer";
import type { CaseId } from "./mockups";

const IDS: CaseId[] = ["home", "booking", "dash"];

/** Confronto prima/dopo incorporato in un articolo del blog (blocco ```compare). */
export default function ComparisonEmbed({ caseId }: { caseId: string }) {
  if (!IDS.includes(caseId as CaseId)) return null;
  return <ComparisonViewer caseId={caseId as CaseId} embedded />;
}
