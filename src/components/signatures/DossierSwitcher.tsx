"use client";

import { useState } from "react";
import { AUTHORITIES, type AuthorityDossier } from "@/data/authorities";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";

export interface DossierLabels {
  tablistLabel: string;
  specSheet: string;
  drawings: string;
  nocs: string;
  submission: string;
  inspections: string;
  disclaimer: string;
}

const DEFAULT_LABELS: DossierLabels = {
  tablistLabel: "Approval authorities",
  specSheet: "Spec sheet",
  drawings: "Drawings",
  nocs: "NOC dependencies",
  submission: "Submission",
  inspections: "Inspections",
  disclaimer: "Disclaimer: requirements are confirmed per project at application review.",
};

/**
 * Sticky Authority Dossier Switcher (editorial plan §3.2).
 * Left column: jurisdiction chapters. Right panel: pinned spec sheet that
 * cross-fades per chapter. Locale-aware via props (AR pages pass Arabic
 * data + labels). Mobile: chapter rail scrolls horizontally.
 */
export default function DossierSwitcher({
  authorities = AUTHORITIES,
  labels = DEFAULT_LABELS,
}: {
  authorities?: AuthorityDossier[];
  labels?: DossierLabels;
}) {
  const [active, setActive] = useState(0);
  const current = authorities[active];

  if (!current) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Chapters — vertical list on desktop, scroll rail on mobile */}
      <div className="lg:col-span-5">
        <div
          role="tablist"
          aria-label={labels.tablistLabel}
          className="flex snap-x gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {authorities.map((authority, index) => {
            const isActive = index === active;
            return (
              <button
                key={authority.id}
                type="button"
                role="tab"
                id={`dossier-tab-${authority.id}`}
                aria-selected={isActive}
                aria-controls="dossier-panel"
                onClick={() => setActive(index)}
                className={`flex snap-start flex-col gap-1 border-s-2 ps-4 py-2 text-left transition-colors duration-150 lg:snap-normal ${
                  isActive
                    ? "border-accent-primary text-ink-primary"
                    : "border-rule-hairline text-ink-body hover:text-ink-primary"
                }`}
              >
                <TechnicalLabel className={isActive ? "text-accent-primary" : ""}>
                  {String(index + 1).padStart(2, "0")} / {authority.acronym}
                </TechnicalLabel>
                <span className="font-heading text-base font-bold">{authority.name}</span>
                <span className="text-xs">{authority.jurisdiction}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Spec sheet — pinned on desktop, wipe transition on change */}
      <div className="lg:col-span-6 lg:col-start-7">
        <div
          key={current.id}
          id="dossier-panel"
          role="tabpanel"
          aria-labelledby={`dossier-tab-${current.id}`}
          className="spec-wipe border border-rule-hairline bg-surface-base p-6 lg:sticky lg:top-24"
        >
          <div className="flex items-baseline justify-between gap-4 border-b border-rule-hairline pb-3">
            <h3 className="font-heading text-xl font-bold text-ink-heading">
              <span className="text-accent-primary">{current.acronym}</span> — {current.name}
            </h3>
            <TechnicalLabel>{labels.specSheet}</TechnicalLabel>
          </div>

          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt>
                <TechnicalLabel className="text-accent-primary">{labels.drawings}</TechnicalLabel>
              </dt>
              {current.drawings.map((item) => (
                <dd key={item} className="mt-1 text-ink-body">
                  {item}
                </dd>
              ))}
            </div>
            <div>
              <dt>
                <TechnicalLabel className="text-accent-primary">{labels.nocs}</TechnicalLabel>
              </dt>
              {current.nocs.map((item) => (
                <dd key={item} className="mt-1 text-ink-body">
                  {item}
                </dd>
              ))}
            </div>
            <div>
              <dt>
                <TechnicalLabel className="text-accent-primary">{labels.submission}</TechnicalLabel>
              </dt>
              <dd className="mt-1 text-ink-body">{current.submission}</dd>
            </div>
            <div>
              <dt>
                <TechnicalLabel className="text-accent-primary">{labels.inspections}</TechnicalLabel>
              </dt>
              <dd className="mt-1 text-ink-body">{current.inspections}</dd>
            </div>
          </dl>

          <p className="mt-4 border-t border-rule-hairline pt-3 text-xs italic text-ink-body">
            {labels.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
