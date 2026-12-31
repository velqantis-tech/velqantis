import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Areas We Serve in Dubai",
  description:
    "Fitout approvals and works across Dubai areas — Business Bay, Dubai Marina, JLT, and more. English and Arabic service. Contact us today.",
};

/** Areas hub — Phase 1 structural stub; the 15 area pages land in the content phase. */
export default function AreasHubPage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="AREAS" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        Hub — Areas We Serve
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        Areas we serve in Dubai
      </h1>
      <p className="mt-6 max-w-xl text-lg text-ink-body">
        Fitout approvals and works across Dubai communities, with the authority and
        developer requirements that apply in each area.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm font-medium text-link underline underline-offset-4"
      >
        Back to home
      </Link>
    </SheetFrame>
  );
}
