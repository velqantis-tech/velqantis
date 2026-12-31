import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";

/** Social links that have a configured URL (env vars may be empty). */
const socialLinks = Object.entries(siteConfig.social)
  .map(([network, url]) => ({ network, url }))
  .filter((link): link is { network: string; url: string } => link.url !== undefined);

const FOOTER_COLUMNS = [
  {
    heading: "Fitout Approvals",
    links: [{ href: "/fitout-approvals", label: "All approval services" }],
  },
  {
    heading: "Fitout Works",
    links: [{ href: "/fitout-works", label: "All fitout works" }],
  },
  {
    heading: "Knowledge",
    links: [
      { href: "/guides", label: "Guides" },
      { href: "/projects", label: "Projects" },
      { href: "/areas", label: "Areas we serve" },
    ],
  },
];

/**
 * Site footer — black surface, gold accents, hairline rules.
 * NAP values are placeholders until confirmed; they must stay byte-for-byte
 * identical across footer, all JSON-LD, and Google Business Profile (rule 00 §6).
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-dark-surface text-surface-alt">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand block — asymmetric span (cols 1–5) */}
          <div className="md:col-span-5">
            <p className="font-heading text-lg font-bold text-surface-base">
              {siteConfig.brandName}
            </p>
            <p className="mt-2 max-w-sm text-sm">
              Interior fitout approvals and fitout works — Dubai, United Arab Emirates.
            </p>

            {socialLinks.length > 0 && (
              <nav aria-label="Social media" className="mt-4">
                <ul className="flex flex-wrap gap-4">
                  {socialLinks.map(({ network, url }) => (
                    <li key={network}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-surface-alt underline decoration-accent-primary underline-offset-4 transition-colors duration-150 hover:text-surface-base"
                      >
                        {network.charAt(0).toUpperCase() + network.slice(1)}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          {/* Link columns — cols 6–12 */}
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.heading} aria-label={column.heading} className="md:col-span-2">
              <TechnicalLabel as="p" className="text-accent-primary">
                {column.heading}
              </TechnicalLabel>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-surface-alt transition-colors duration-150 hover:text-surface-base"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Quote column */}
          <div className="md:col-span-3">
            <TechnicalLabel as="p" className="text-accent-primary">
              Start a project
            </TechnicalLabel>
            <Link
              href="/get-a-quote"
              className="mt-3 inline-block bg-accent-cta px-4 py-2 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-accent-cta-hover"
            >
              Get a Quote
            </Link>
          </div>
        </div>

        {/* NAP block — must remain byte-for-byte identical everywhere */}
        <div className="mt-10 border-t border-rule-hairline pt-6 text-xs">
          <p>{siteConfig.nap.legalName}</p>
          <p>{siteConfig.nap.address}</p>
          <p>
            <a
              href={`tel:${siteConfig.nap.phone.replace(/[^+\d]/g, "")}`}
              className="hover:text-surface-base"
            >
              {siteConfig.nap.phone}
            </a>
          </p>
          <p className="mt-2">
            © {year} {siteConfig.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
