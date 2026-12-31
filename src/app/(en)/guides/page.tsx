import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Fitout Guides for Dubai",
  description:
    "Guides on fitout approval costs, documents, and renovation rules in Dubai. Written for property owners and tenants. Contact us today.",
};

/** Guides hub — Phase 1 structural stub; the 90-guide knowledge base lands in the content phase. */
export default function GuidesHubPage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="GUIDES" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        Hub — Knowledge Base
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        Fitout guides for Dubai
      </h1>
      <p className="mt-6 max-w-xl text-lg text-ink-body">
        Practical guides on fitout approval costs, required documents, and renovation
        rules across Dubai authorities and developers.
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
