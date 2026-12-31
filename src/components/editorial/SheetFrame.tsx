import type { ReactNode } from "react";
import TechnicalLabel from "./TechnicalLabel";

/**
 * Sheet frame — every major section is a "drawing sheet" separated by
 * full-width hairline rules with registration ticks (never boxed cards).
 * The title block sits bottom-right (desktop) / top (mobile) in mono type:
 * sheet number, section name, scale marker, revision, last-updated date
 * (editorial plan §1.2). The date doubles as the SEO freshness signal.
 */
export default function SheetFrame({
  id,
  number,
  title,
  lastUpdated,
  rev = "REV A",
  scale = "NTS",
  tone = "light",
  children,
}: {
  /** Anchor id — the sheet index rail links here (e.g. "sheet-01"). */
  id: string;
  /** Sheet number, e.g. "01". */
  number: string;
  /** Section name, e.g. "HERO". */
  title: string;
  /** ISO date — doubles as the visible freshness signal. */
  lastUpdated: string;
  rev?: string;
  scale?: string;
  tone?: "light" | "alt" | "dark";
  children: ReactNode;
}) {
  const toneClass =
    tone === "dark"
      ? "bg-dark-surface text-surface-base"
      : tone === "alt"
        ? "bg-surface-alt"
        : "bg-surface-base";

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={toneClass}>
      <div className="sheet-rule" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-16">
        {children}
        <div
          className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-1 md:justify-end"
          aria-hidden="true"
        >
          <TechnicalLabel as="p" className="text-accent-primary">
            SH-{number}
          </TechnicalLabel>
          <TechnicalLabel as="p">{title}</TechnicalLabel>
          <TechnicalLabel as="p">{scale}</TechnicalLabel>
          <TechnicalLabel as="p">{rev}</TechnicalLabel>
          <TechnicalLabel as="p">{lastUpdated}</TechnicalLabel>
        </div>
      </div>
    </section>
  );
}
