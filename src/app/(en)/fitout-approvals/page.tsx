import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Fitout Approvals in Dubai",
  description:
    "Fitout approval services in Dubai across DM, DDA, DSO and developer authorities. Bilingual English and Arabic support. Contact us today.",
};

/** Approvals hub — Phase 1 structural stub; full 13-section hub content lands in the content phase. */
export default function ApprovalsHubPage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="APPROVALS" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        Hub — Fitout Approvals
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        Fitout approvals in Dubai
      </h1>
      <p className="mt-6 max-w-xl text-lg text-ink-body">
        Permit applications across Dubai Municipality, DDA, DSO, and developer
        authorities — drawings, NOCs, and inspections handled through to the
        completion certificate.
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
