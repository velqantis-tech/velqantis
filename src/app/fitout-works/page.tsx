import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Fitout Works in Dubai",
  description:
    "Apartment, villa, and office fitout and renovation works in Dubai, executed to approved drawings. English and Arabic service. Get a free quote.",
};

/** Works hub — Phase 1 structural stub; full hub content lands in the content phase. */
export default function WorksHubPage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="WORKS" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        Hub — Fitout Works
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        Fitout works in Dubai
      </h1>
      <p className="mt-6 max-w-xl text-lg text-ink-body">
        Renovation and fitout works for apartments, villas, offices, and retail units
        across Dubai — joinery, partitions, and finishes delivered on site.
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
