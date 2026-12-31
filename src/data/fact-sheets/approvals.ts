/**
 * Fact sheets — the ONLY source for fees, timelines, and statistics
 * (rule 00 §3.9). Every numeric claim on the site comes from a human-verified
 * entry here or is explicitly marked `needs-review`.
 *
 * STATUS KEY:
 * - "verified"    — human-checked, safe to publish
 * - "needs-review"— placeholder; must be verified before launch
 */

export interface FactStat {
  label: string;
  value: string;
  status: "verified" | "needs-review";
}

export interface TimelineRow {
  stage: string;
  duration: string;
  status: "verified" | "needs-review";
}

export interface CostRow {
  item: string;
  range: string;
  status: "verified" | "needs-review";
}

export interface ApprovalFactSheet {
  id: string;
  /** Overall sheet status — publish only when "verified". */
  status: "verified" | "needs-review";
  stats: FactStat[];
  timeline: TimelineRow[];
  costs: CostRow[];
}

export const dmFitoutApproval: ApprovalFactSheet = {
  id: "dm-fitout-approval",
  status: "needs-review",
  stats: [
    { label: "Permit validity", value: "[needs-review]", status: "needs-review" },
    { label: "Typical approval turnaround", value: "[needs-review]", status: "needs-review" },
    { label: "Drawing sets required", value: "[needs-review]", status: "needs-review" },
    { label: "Inspections before completion", value: "[needs-review]", status: "needs-review" },
  ],
  timeline: [
    { stage: "Drawing preparation", duration: "[needs-review]", status: "needs-review" },
    { stage: "Authority submission and review", duration: "[needs-review]", status: "needs-review" },
    { stage: "Comment resolution (if raised)", duration: "[needs-review]", status: "needs-review" },
    { stage: "Site inspections", duration: "[needs-review]", status: "needs-review" },
    { stage: "Completion certificate", duration: "[needs-review]", status: "needs-review" },
  ],
  costs: [
    { item: "Authority permit fees", range: "[needs-review]", status: "needs-review" },
    { item: "Drawing and documentation", range: "[needs-review]", status: "needs-review" },
    { item: "Approval handling service", range: "[needs-review]", status: "needs-review" },
  ],
};
