import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import SheetIndexRail from "@/components/editorial/SheetIndexRail";
import JurisdictionTicker from "@/components/editorial/JurisdictionTicker";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import DossierSwitcher from "@/components/signatures/DossierSwitcher";
import RedlineLoupe from "@/components/signatures/RedlineLoupe";
import ApprovalPath from "@/components/signatures/ApprovalPath";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { SITE_LAST_UPDATED } from "@/lib/constants";

/** Self-referencing canonical + hreflang (rule 03 §3). */
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "en-AE": "/",
      "ar-AE": "/ar",
      "x-default": "/",
    },
  },
};

const SHEETS = [
  { id: "sheet-01", number: "01", label: "Hero" },
  { id: "sheet-02", number: "02", label: "Authorities" },
  { id: "sheet-03", number: "03", label: "Drawing vs site" },
  { id: "sheet-04", number: "04", label: "Approval path" },
  { id: "sheet-05", number: "05", label: "Start" },
];

/** Authority acronyms stay Latin in both locales (editorial plan §6.6). */
const AUTHORITIES = ["DM", "DCD", "DDA", "Trakhees", "Emaar", "Nakheel"];

/**
 * Homepage — Tier A signature page: SH-01 hero plate, SH-02 authority
 * dossier, SH-03 redline loupe, SH-04 horizontal approval path,
 * SH-05 closing (editorial plan §2.4).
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

      {/* SH-02 — AUTHORITY DOSSIER (signature: DossierSwitcher) */}
      <SheetFrame
        id="sheet-02"
        number="02"
        title="AUTHORITIES"
        lastUpdated={SITE_LAST_UPDATED}
        tone="alt"
      >
        <div className="mb-8 max-w-2xl">
          <TechnicalLabel as="p" className="text-accent-primary">
            02 / Jurisdictions
          </TechnicalLabel>
          <h2 className="mt-3 text-2xl font-bold text-ink-heading md:text-3xl">
            Six authorities, one approval path
          </h2>
          <p className="mt-3 text-ink-body">
            Every Dubai fitout answers to a specific set of authorities. Switch
            between them to see the drawings, NOCs, and inspections each one
            requires.
          </p>
        </div>
        <DossierSwitcher />
      </SheetFrame>

      {/* SH-03 — REDLINE LOUPE (signature: RedlineLoupe) */}
      <SheetFrame id="sheet-03" number="03" title="DRAWING VS SITE" lastUpdated={SITE_LAST_UPDATED}>
        <div className="mb-8 max-w-2xl" data-reveal>
          <TechnicalLabel as="p" className="text-accent-primary">
            03 / Redline to reality
          </TechnicalLabel>
          <h2 className="mt-3 text-2xl font-bold text-ink-heading md:text-3xl">
            Approved drawings, executed on site
          </h2>
          <p className="mt-3 text-ink-body">
            Drag the ruler to compare the technical drawing with the built result.
            Real project pairs replace this placeholder as photography arrives.
          </p>
        </div>
        <div data-reveal>
          <RedlineLoupe />
        </div>
      </SheetFrame>

      {/* SH-04 — HORIZONTAL APPROVAL PATH (signature: ApprovalPath) */}
      <SheetFrame
        id="sheet-04"
        number="04"
        title="APPROVAL PATH"
        lastUpdated={SITE_LAST_UPDATED}
        tone="alt"
      >
        <div className="mb-8 max-w-2xl">
          <TechnicalLabel as="p" className="text-accent-primary">
            04 / The path
          </TechnicalLabel>
          <h2 className="mt-3 text-2xl font-bold text-ink-heading md:text-3xl">
            From concept to completion certificate
          </h2>
          <p className="mt-3 text-ink-body">
            Five phases carry a fitout from first drawing to signed handover.
          </p>
        </div>
        <ApprovalPath />
      </SheetFrame>

      {/* SH-05 — CLOSING: pillars + CTA */}
      <SheetFrame
        id="sheet-05"
        number="05"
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
            <nav aria-label="Related topics" className="mt-6">
              <ul className="space-y-2 text-sm text-surface-alt">
                <li>
                  For permit handling across every authority, see our{" "}
                  <Link
                    href="/fitout-approvals"
                    className="text-accent-primary underline underline-offset-4"
                  >
                    fitout approvals hub
                  </Link>
                  .
                </li>
                <li>
                  For the works themselves, our{" "}
                  <Link
                    href="/fitout-works"
                    className="text-accent-primary underline underline-offset-4"
                  >
                    fitout works services
                  </Link>{" "}
                  cover execution from survey to handover.
                </li>
              </ul>
            </nav>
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
