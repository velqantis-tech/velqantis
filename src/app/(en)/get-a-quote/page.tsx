import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { siteConfig } from "@/lib/site-config";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Request a free quote for fitout approvals or fitout works in Dubai. Share your space and scope — we respond with a clear way forward.",
};

/** Quote wizard — Tier C utility page. Phase 1 stub; multi-step wizard lands in the conversion phase. */
export default function GetAQuotePage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="QUOTE" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        Start a project
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        Get a free quote
      </h1>
      <p className="mt-6 max-w-xl text-lg text-ink-body">
        The multi-step quote wizard opens here. For now, email us at{" "}
        <a
          href={`mailto:${siteConfig.nap.email}`}
          className="text-link underline underline-offset-4"
        >
          {siteConfig.nap.email}
        </a>{" "}
        and tell us about your space and scope.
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
