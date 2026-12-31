"use client";

import { useEffect, useRef } from "react";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";

export interface PathPhase {
  title: string;
  text: string;
}

const DEFAULT_PHASES: PathPhase[] = [
  {
    title: "Concept",
    text: "The space is surveyed and the fitout scope is drawn — plans, elevations, and services layouts prepared for the authorities.",
  },
  {
    title: "Authority Submission",
    text: "The drawing set, NOCs, and contractor documents are filed with the relevant authority and fees are assessed.",
  },
  {
    title: "Comment Resolution",
    text: "Authority comments, if raised, are answered with drawing revisions until the permit is issued.",
  },
  {
    title: "Site Inspection",
    text: "Inspections confirm the works on site match the approved drawings, including fire and safety requirements.",
  },
  {
    title: "Completion Certificate",
    text: "Final approvals are signed off and the completion certificate is issued for handover.",
  },
];

/**
 * Horizontal Approval Path (editorial plan §3.3).
 * Desktop (≥ 1024px, motion allowed): the section pins while vertical scroll
 * drives the blueprint strip horizontally (rAF-throttled, transform only).
 * RTL: the transform direction flips under [dir="rtl"] (editorial plan §6).
 * Everywhere else: a native scroll-snap strip — 84vw cards on mobile.
 * Locale-aware via the `phases` prop (AR pages pass Arabic phases).
 */
export default function ApprovalPath({
  phases = DEFAULT_PHASES,
  phaseLabel = "PHASE",
}: {
  phases?: PathPhase[];
  phaseLabel?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktop || reduced) return;

    wrap.classList.add("approval-path--pinned");

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = wrap.getBoundingClientRect();
      const scrollable = wrap.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const distance = track.scrollWidth - track.clientWidth;
      // RTL: content flows right-to-left, so the track shifts the other way.
      const direction = document.documentElement.dir === "rtl" ? 1 : -1;
      track.style.transform = `translateX(${(direction * progress * distance).toFixed(1)}px)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      wrap.classList.remove("approval-path--pinned");
      track.style.transform = "";
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={wrapRef} className="approval-path">
      <div className="approval-path__sticky">
        <div
          ref={trackRef}
          className="approval-path__track flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {phases.map((phase, index) => (
            <article
              key={phase.title}
              className="flex w-[84vw] flex-none snap-center flex-col gap-2 border border-rule-hairline bg-surface-base p-6 md:w-[32rem]"
            >
              <TechnicalLabel className="text-accent-primary">
                {String(index + 1).padStart(2, "0")} / {phaseLabel}
              </TechnicalLabel>
              <h3 className="font-heading text-xl font-bold text-ink-heading">{phase.title}</h3>
              <p className="text-sm text-ink-body">{phase.text}</p>
            </article>
          ))}
        </div>
        {/* Vernier ruler — static tick track below the strip */}
        <div aria-hidden="true" className="ruler-ticks mt-2 h-3 w-full" />
      </div>
    </div>
  );
}
