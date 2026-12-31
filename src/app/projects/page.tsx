import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Fitout Projects in Dubai",
  description:
    "Anonymized fitout and renovation case studies across Dubai — scope, timeline, and approval path per project. Contact us today.",
};

/** Projects hub — Phase 1 structural stub; case studies land in the content phase. */
export default function ProjectsHubPage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="PROJECTS" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        Hub — Case Studies
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        Fitout projects in Dubai
      </h1>
      <p className="mt-6 max-w-xl text-lg text-ink-body">
        Anonymized case studies with scope, timeline, and the approval path each
        project followed.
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
