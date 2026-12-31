import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import SheetIndexRail from "@/components/editorial/SheetIndexRail";
import JurisdictionTicker from "@/components/editorial/JurisdictionTicker";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";
import { dmFitoutApproval } from "@/data/fact-sheets/approvals";
import {
  breadcrumbListSchema,
  faqPageSchema,
  howToSchema,
  jsonLdScript,
  serviceSchema,
  type FaqItem,
  type HowToStep,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "DM Fitout Approval in Dubai",
  description:
    "Dubai Municipality fitout permits handled end to end — drawings, NOCs, submissions, and inspections. English and Arabic service. Get a free quote.",
};

const SHEETS = [
  { id: "sheet-01", number: "01", label: "Overview" },
  { id: "sheet-02", number: "02", label: "Facts" },
  { id: "sheet-03", number: "03", label: "Scope" },
  { id: "sheet-04", number: "04", label: "Documents" },
  { id: "sheet-05", number: "05", label: "Process" },
  { id: "sheet-06", number: "06", label: "Timeline" },
  { id: "sheet-07", number: "07", label: "Rejections" },
  { id: "sheet-08", number: "08", label: "Case" },
  { id: "sheet-09", number: "09", label: "FAQ" },
  { id: "sheet-10", number: "10", label: "Next" },
];

const DOCUMENTS = [
  "Site and floor plans of the existing space",
  "Proposed fitout drawings (plan, elevation, sections)",
  "Reflected ceiling and lighting layout",
  "Electrical and air-conditioning layout",
  "Title deed or Ejari tenancy contract",
  "Owner / landlord NOC for the works",
  "Contractor trade license and permit application",
];

const STEPS: HowToStep[] = [
  {
    name: "Prepare the drawing set",
    text: "Measured plans of the space are drawn and the proposed fitout is documented across plan, elevation, and services layouts.",
  },
  {
    name: "Confirm ownership and NOCs",
    text: "The title deed or Ejari contract, the owner NOC, and the contractor license are gathered before anything is submitted.",
  },
  {
    name: "Submit to Dubai Municipality",
    text: "The application and drawings are filed through the authority's permitting process, with fees paid as assessed.",
  },
  {
    name: "Resolve authority comments",
    text: "If the authority raises comments, the drawings are revised and resubmitted until the permit is issued.",
  },
  {
    name: "Pass site inspections",
    text: "Inspections confirm the works match the approved drawings, including fire and safety requirements.",
  },
  {
    name: "Obtain the completion certificate",
    text: "Once final inspections pass, the completion certificate is issued and the space is handed over.",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "What is a DM fitout approval?",
    answer:
      "A DM fitout approval is the permit Dubai Municipality issues before interior fitout works can start in a mainland Dubai property. It confirms the proposed works comply with building, safety, and planning requirements.",
  },
  {
    question: "Who needs a DM fitout approval?",
    answer:
      "Property owners, tenants, and businesses planning interior fitout or renovation works in mainland Dubai need the approval before work starts on site, whether the space is residential or commercial.",
  },
  {
    question: "Which documents are required for a DM fitout approval?",
    answer:
      "A complete application includes fitout drawings, a title deed or Ejari contract, the owner NOC, and the contractor's trade license. The documents table on this page lists the full set.",
  },
  {
    question: "How long does a DM fitout approval take?",
    answer:
      "The timeline depends on how complete the drawings are and the authority's review queue. We confirm the current expected timeline when we review your scope, before any submission is made.",
  },
  {
    question: "Can fitout works start before the permit is issued?",
    answer:
      "No. Starting fitout works before the permit is issued can lead to stop-work orders, fines, and problems obtaining the completion certificate. Works begin only after the permit is in hand.",
  },
  {
    question: "Do tenants need the landlord's approval?",
    answer:
      "Yes. Tenants typically need a landlord or owner NOC together with a valid Ejari contract before a fitout permit application can proceed.",
  },
];

const jsonLd = jsonLdScript([
  serviceSchema({
    name: "DM Fitout Approval in Dubai",
    description:
      "Dubai Municipality fitout permit handling in Dubai — drawings, NOCs, submissions, comment resolution, and inspections through to the completion certificate.",
    path: "/fitout-approvals/dm-fitout-approval",
    serviceType: "Fitout permit approval service",
  }),
  faqPageSchema(FAQS),
  howToSchema({
    name: "How to obtain a DM fitout approval",
    description:
      "The process for obtaining a Dubai Municipality fitout permit, from drawing preparation to the completion certificate.",
    steps: STEPS,
  }),
  breadcrumbListSchema([
    { name: "Home", item: "/" },
    { name: "Fitout Approvals", item: "/fitout-approvals" },
    { name: "DM Fitout Approval", item: "/fitout-approvals/dm-fitout-approval" },
  ]),
]);

/** Needs-review marker for unverified fact-sheet values (rule 00 §3.9). */
function NeedsReview({ children }: { children: string }) {
  return (
    <span className="text-ink-body">
      {children}
      <TechnicalLabel as="span" className="ms-2 text-accent-primary">
        needs-review
      </TechnicalLabel>
    </span>
  );
}

/**
 * DM fitout approval spoke — Tier A page, 13-section contract mapped onto
 * editorial sheets SH-01 → SH-10 (editorial plan §4.1).
 * Numbers appear only from the fact sheet, marked needs-review until verified.
 */
export default function DmFitoutApprovalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <SheetIndexRail items={SHEETS.slice(0, 6)} />

      {/* SH-01 — H1 + Direct Answer + jurisdiction ticker */}
      <SheetFrame id="sheet-01" number="01" title="OVERVIEW" lastUpdated={SITE_LAST_UPDATED}>
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <TechnicalLabel as="p" className="text-accent-primary">
              Approval service — Dubai Municipality
            </TechnicalLabel>
            <h1
              id="sheet-01-title"
              className="mt-4 text-4xl font-bold leading-tight text-ink-heading md:text-5xl"
            >
              DM fitout approval in Dubai
            </h1>
            {/* Direct Answer block — final state, never animated (AEO carve-out) */}
            <p className="mt-6 max-w-2xl text-lg text-ink-body">
              A DM fitout approval is the permit Dubai Municipality issues before
              interior fitout works can start in a mainland Dubai property. Property
              owners, tenants, and businesses planning fitout works need it, and the
              permit is issued once drawings, NOCs, and the contractor license are
              accepted and fees are paid.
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
                All approval services
              </Link>
            </div>
          </div>
          <div className="md:col-span-3 md:col-start-10">
            <ul className="space-y-2 border-s border-rule-hairline ps-4">
              <li>
                <TechnicalLabel>Authority: Dubai Municipality</TechnicalLabel>
              </li>
              <li>
                <TechnicalLabel>Applies to: mainland Dubai</TechnicalLabel>
              </li>
              <li>
                <TechnicalLabel>EN / AR service</TechnicalLabel>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12">
          <JurisdictionTicker
            items={[
              { label: "DM", href: "/fitout-approvals/dm-fitout-approval" },
              { label: "DCD", href: "/fitout-approvals" },
              { label: "DDA", href: "/fitout-approvals" },
              { label: "Trakhees", href: "/fitout-approvals" },
              { label: "Emaar", href: "/fitout-approvals" },
              { label: "Nakheel", href: "/fitout-approvals" },
            ]}
          />
        </div>
      </SheetFrame>

      {/* SH-02 — Stats strip (fact-sheet sourced, needs-review until verified) */}
      <SheetFrame
        id="sheet-02"
        number="02"
        title="FACTS"
        lastUpdated={SITE_LAST_UPDATED}
        tone="alt"
      >
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {dmFitoutApproval.stats.map((stat) => (
            <li key={stat.label} className="border-s border-rule-hairline ps-4">
              <p className="font-heading text-2xl font-bold text-ink-heading">
                <NeedsReview>{stat.value}</NeedsReview>
              </p>
              <TechnicalLabel as="p" className="mt-1">
                {stat.label}
              </TechnicalLabel>
            </li>
          ))}
        </ul>
      </SheetFrame>

      {/* SH-03 — What it is / Who needs it */}
      <SheetFrame id="sheet-03" number="03" title="SCOPE" lastUpdated={SITE_LAST_UPDATED}>
        <div className="grid gap-10 md:grid-cols-12" data-reveal>
          <article className="md:col-span-6">
            <h2 className="text-2xl font-bold text-ink-heading md:text-3xl">
              What the approval covers
            </h2>
            <p className="mt-4 text-ink-body">
              The permit covers the interior fitout of a property — partitions,
              ceiling and lighting works, electrical and air-conditioning
              modifications, and finishes. It confirms the proposed works comply
              with the building and safety requirements set by Dubai Municipality
              before anything is built on site.
            </p>
          </article>
          <article className="md:col-span-5 md:col-start-8">
            <h2 className="text-2xl font-bold text-ink-heading md:text-3xl">
              Who needs it
            </h2>
            <p className="mt-4 text-ink-body">
              Owners and tenants renovating apartments or villas, and businesses
              fitting out offices, shops, restaurants, clinics, and salons in
              mainland Dubai. Tenants apply with a landlord NOC and a valid
              Ejari contract.
            </p>
          </article>
        </div>
      </SheetFrame>

      {/* SH-04 — Documents table + disclaimer row */}
      <SheetFrame
        id="sheet-04"
        number="04"
        title="DOCUMENTS"
        lastUpdated={SITE_LAST_UPDATED}
        tone="alt"
      >
        <h2 className="text-2xl font-bold text-ink-heading md:text-3xl">
          Documents required
        </h2>
        <table className="mt-6 w-full border-collapse text-left">
          <caption className="sr-only">Documents required for a DM fitout approval</caption>
          <thead>
            <tr className="border-b border-rule-hairline">
              <th scope="col" className="py-2 pe-4">
                <TechnicalLabel as="span">Document</TechnicalLabel>
              </th>
              <th scope="col" className="py-2">
                <TechnicalLabel as="span">Notes</TechnicalLabel>
              </th>
            </tr>
          </thead>
          <tbody>
            {DOCUMENTS.map((doc) => (
              <tr key={doc} className="border-b border-rule-hairline">
                <td className="py-3 pe-4 text-ink-body">{doc}</td>
                <td className="py-3 text-sm text-ink-body">
                  Confirmed at application review
                </td>
              </tr>
            ))}
            <tr>
              <td className="py-3 pe-4 text-sm italic" colSpan={2}>
                Disclaimer: document requirements are confirmed by the authority at
                the time of application and may vary by project type.
              </td>
            </tr>
          </tbody>
        </table>
      </SheetFrame>

      {/* SH-05 — HowTo process */}
      <SheetFrame id="sheet-05" number="05" title="PROCESS" lastUpdated={SITE_LAST_UPDATED}>
        <h2 className="text-2xl font-bold text-ink-heading md:text-3xl">
          How the approval process runs
        </h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-2" data-reveal>
          {STEPS.map((step, index) => (
            <li key={step.name} className="border-s border-accent-primary ps-4">
              <TechnicalLabel as="p" className="text-accent-primary">
                {String(index + 1).padStart(2, "0")}
              </TechnicalLabel>
              <h3 className="mt-1 font-heading text-lg font-bold text-ink-heading">
                {step.name}
              </h3>
              <p className="mt-1 text-sm text-ink-body">{step.text}</p>
            </li>
          ))}
        </ol>
      </SheetFrame>

      {/* SH-06 — Timeline & cost tables + disclaimer rows */}
      <SheetFrame
        id="sheet-06"
        number="06"
        title="TIMELINE"
        lastUpdated={SITE_LAST_UPDATED}
        tone="alt"
      >
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="text-2xl font-bold text-ink-heading md:text-3xl">Timeline</h2>
            <table className="mt-4 w-full border-collapse text-left">
              <caption className="sr-only">Typical DM fitout approval timeline</caption>
              <tbody>
                {dmFitoutApproval.timeline.map((row) => (
                  <tr key={row.stage} className="border-b border-rule-hairline">
                    <th scope="row" className="py-2 pe-4 text-left font-normal text-ink-body">
                      {row.stage}
                    </th>
                    <td className="py-2 text-sm">
                      <NeedsReview>{row.duration}</NeedsReview>
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 text-xs italic" colSpan={2}>
                    Disclaimer: durations are confirmed per project once scope is reviewed.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <h2 className="text-2xl font-bold text-ink-heading md:text-3xl">Cost factors</h2>
            <table className="mt-4 w-full border-collapse text-left">
              <caption className="sr-only">DM fitout approval cost components</caption>
              <tbody>
                {dmFitoutApproval.costs.map((row) => (
                  <tr key={row.item} className="border-b border-rule-hairline">
                    <th scope="row" className="py-2 pe-4 text-left font-normal text-ink-body">
                      {row.item}
                    </th>
                    <td className="py-2 text-sm">
                      <NeedsReview>{row.range}</NeedsReview>
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 text-xs italic" colSpan={2}>
                    Disclaimer: indicative only; a written quotation is issued per project.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </SheetFrame>

      {/* SH-07 — Top rejection reasons */}
      <SheetFrame id="sheet-07" number="07" title="REJECTIONS" lastUpdated={SITE_LAST_UPDATED}>
        <h2 className="text-2xl font-bold text-ink-heading md:text-3xl">
          Common reasons applications are rejected
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2" data-reveal>
          {[
            "Incomplete drawing sets missing services or elevation views",
            "Works that exceed the approved scope or the property's allowed use",
            "Missing owner NOC or an invalid Ejari contract",
            "Contractor license not covering the permitted activity",
            "Outstanding fire and safety requirements",
          ].map((reason) => (
            <li key={reason} className="border-s border-rule-hairline ps-4 text-ink-body">
              {reason}
            </li>
          ))}
        </ul>
      </SheetFrame>

      {/* SH-08 — Anonymized case + Why us (real data required — placeholder) */}
      <SheetFrame
        id="sheet-08"
        number="08"
        title="CASE"
        lastUpdated={SITE_LAST_UPDATED}
        tone="alt"
      >
        <h2 className="text-2xl font-bold text-ink-heading md:text-3xl">
          From the site
        </h2>
        <p className="mt-4 max-w-2xl text-ink-body">
          <NeedsReview>
            A real anonymized project case study will be published here once project
            data is verified.
          </NeedsReview>{" "}
          We do not publish invented projects — every case study is drawn from a
          completed fitout and published with client permission.
        </p>
      </SheetFrame>

      {/* SH-09 — FAQ (final state, verbatim in FAQPage schema) */}
      <SheetFrame id="sheet-09" number="09" title="FAQ" lastUpdated={SITE_LAST_UPDATED}>
        <h2 className="text-2xl font-bold text-ink-heading md:text-3xl">
          Frequently asked questions
        </h2>
        <dl className="mt-6 divide-y divide-rule-hairline">
          {FAQS.map((faq) => (
            <div key={faq.question} className="py-4">
              <dt className="font-heading text-lg font-bold text-ink-heading">
                {faq.question}
              </dt>
              <dd className="mt-2 text-ink-body">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </SheetFrame>

      {/* SH-10 — Related anchor sentences + CTA */}
      <SheetFrame
        id="sheet-10"
        number="10"
        title="NEXT"
        lastUpdated={SITE_LAST_UPDATED}
        tone="dark"
      >
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-3xl font-bold text-surface-base md:text-4xl">
              Plan the approval before the works
            </h2>
            <p className="mt-4 max-w-xl text-surface-alt">
              Share your space and scope — we review the approval path and come back
              with a clear way forward.
            </p>
          </div>
          <div className="flex items-start md:col-span-5 md:justify-end">
            <Link
              href="/get-a-quote"
              className="bg-accent-cta px-6 py-3 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-accent-cta-hover"
            >
              Get a free quote
            </Link>
          </div>
        </div>
        <nav aria-label="Related topics" className="mt-10">
          <ul className="space-y-2 text-sm text-surface-alt">
            <li>
              This service is part of our{" "}
              <Link
                href="/fitout-approvals"
                className="text-accent-primary underline underline-offset-4"
              >
                fitout approvals hub
              </Link>
              , covering every authority you may need for a Dubai project.
            </li>
            <li>
              If you are planning the works themselves, our{" "}
              <Link
                href="/fitout-works"
                className="text-accent-primary underline underline-offset-4"
              >
                fitout works services
              </Link>{" "}
              cover execution from survey to handover.
            </li>
            <li>
              For costs, rules, and document checklists, browse the{" "}
              <Link
                href="/guides"
                className="text-accent-primary underline underline-offset-4"
              >
                fitout knowledge guides
              </Link>
              .
            </li>
          </ul>
        </nav>
      </SheetFrame>
    </>
  );
}
