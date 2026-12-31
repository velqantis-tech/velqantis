import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import SheetIndexRail from "@/components/editorial/SheetIndexRail";
import JurisdictionTicker from "@/components/editorial/JurisdictionTicker";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { siteConfig } from "@/lib/site-config";
import { SITE_LAST_UPDATED } from "@/lib/constants";

const SHEETS = [
  { id: "sheet-01", number: "01", label: "Hero" },
  { id: "sheet-02", number: "02", label: "Pillars" },
  { id: "sheet-03", number: "03", label: "Start" },
];

/** Authority acronyms stay Latin in both locales (editorial plan §6.6). */
const AUTHORITIES = ["DM", "DCD", "DDA", "Trakhees", "Emaar", "Nakheel"];

/**
 * Homepage — Tier A signature page, built as editorial drawing sheets.
 * Phase 1 wireframe: SH-01 hero plate, SH-02 dual pillars, SH-03 closing CTA.
 */
export default function HomePage() {
  return (
    <>
      <SheetIndexRail items={SHEETS} />

      {/* SH-01 — HERO PLATE */}
      <SheetFrame id="sheet-01" number="01" title="HERO" lastUpdated={SITE_LAST_UPDATED}>
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <TechnicalLabel as="p" className="text-accent-primary">
              Interior fitout — Dubai, UAE
            </TechnicalLabel>
            <h1
              id="sheet-01-title"
              className="mt-4 text-4xl font-bold leading-tight text-ink-heading md:text-6xl"
            >
              Interior fitout approvals and works in Dubai
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-body">
              {siteConfig.brandName} takes fitout projects from first permit to final
              handover — approvals drawn to authority requirements, works executed to
              the drawings. Bilingual service in English and Arabic.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/get-a-quote"
                className="bg-accent-cta px-6 py-3 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-accent-cta-hover"
              >
                Get a free quote
              </Link>
              <Link
                href="/fitout-approvals"
                className="border border-ink-primary px-6 py-3 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-surface-card"
              >
                Explore approvals
              </Link>
            </div>
          </div>

          {/* Technical metadata — cols 10–12, cols 8–9 intentionally empty */}
          <div className="md:col-span-3 md:col-start-10">
            <ul className="space-y-2 border-s border-rule-hairline ps-4">
              <li>
                <TechnicalLabel>Dubai, United Arab Emirates</TechnicalLabel>
              </li>
              <li>
                <TechnicalLabel>Approvals + Works</TechnicalLabel>
              </li>
              <li>
                <TechnicalLabel>EN / AR service</TechnicalLabel>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <JurisdictionTicker
            items={AUTHORITIES.map((label) => ({ label, href: "/fitout-approvals" }))}
          />
        </div>
      </SheetFrame>

      {/* SH-02 — DUAL PILLARS */}
      <SheetFrame
        id="sheet-02"
        number="02"
        title="PILLARS"
        lastUpdated={SITE_LAST_UPDATED}
        tone="alt"
      >
        <div className="grid gap-10 md:grid-cols-12">
          <article className="md:col-span-7">
            <TechnicalLabel as="p" className="text-accent-primary">
              02 / Approvals
            </TechnicalLabel>
            <h2 className="mt-3 text-2xl font-bold text-ink-heading md:text-3xl">
              Fitout approvals, submitted right the first time
            </h2>
            <p className="mt-4 max-w-xl text-ink-body">
              Permit applications across Dubai authorities and developers — drawings,
              NOCs, and inspections handled from preparation to completion certificate.
            </p>
            <Link
              href="/fitout-approvals"
              className="mt-4 inline-block text-sm font-medium text-link underline underline-offset-4 transition-colors duration-150 hover:text-accent-primary-strong"
            >
              View approval services
            </Link>
          </article>

          <article className="md:col-span-4 md:col-start-9">
            <TechnicalLabel as="p" className="text-accent-primary">
              02 / Works
            </TechnicalLabel>
            <h2 className="mt-3 text-2xl font-bold text-ink-heading md:text-3xl">
              Fitout works, executed to the drawings
            </h2>
            <p className="mt-4 text-ink-body">
              Renovation and fitout works for apartments, villas, offices, and retail
              units — joinery, partitions, and finishes delivered on site.
            </p>
            <Link
              href="/fitout-works"
              className="mt-4 inline-block text-sm font-medium text-link underline underline-offset-4 transition-colors duration-150 hover:text-accent-primary-strong"
            >
              View fitout works
            </Link>
          </article>
        </div>
      </SheetFrame>

      {/* SH-03 — CLOSING CTA */}
      <SheetFrame
        id="sheet-03"
        number="03"
        title="START"
        lastUpdated={SITE_LAST_UPDATED}
        tone="dark"
      >
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <TechnicalLabel as="p" className="text-accent-primary">
              Start a project
            </TechnicalLabel>
            <h2 className="mt-3 text-3xl font-bold text-surface-base md:text-4xl">
              Tell us what you are fitting out
            </h2>
            <p className="mt-4 max-w-xl text-surface-alt">
              Share your space and scope — we review the approval path and come back
              with a clear way forward.
            </p>
          </div>
          <div className="flex items-start md:col-span-4 md:justify-end">
            <Link
              href="/get-a-quote"
              className="bg-accent-cta px-6 py-3 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-accent-cta-hover"
            >
              Get a free quote
            </Link>
          </div>
        </div>
      </SheetFrame>
    </>
  );
}
