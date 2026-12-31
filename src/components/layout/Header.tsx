import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/** Primary navigation — the five hubs. Real server-rendered links (rule 00 §3.6). */
const NAV = [
  { href: "/fitout-approvals", label: "Approvals" },
  { href: "/fitout-works", label: "Works" },
  { href: "/guides", label: "Guides" },
  { href: "/projects", label: "Projects" },
  { href: "/areas", label: "Areas" },
];

/**
 * Site header — sticky, hairline-ruled, golden & black.
 * The full mega menu, mobile drawer, and language switch arrive in the
 * layout phase; this is the Phase 1 editorial skeleton.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-rule-hairline bg-surface-base">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 font-heading text-lg font-bold text-ink-primary"
          aria-label={`${siteConfig.brandName} — home`}
        >
          <span aria-hidden="true" className="inline-block h-3 w-3 bg-accent-primary" />
          {siteConfig.brandName}
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-ink-body transition-colors duration-150 hover:text-accent-primary-strong"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/get-a-quote"
            className="bg-accent-cta px-4 py-2 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-accent-cta-hover"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
