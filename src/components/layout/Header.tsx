import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/**
 * Site header — phase 0 skeleton.
 * The full header (mega menu, mobile nav, language switch) is built in the
 * layout phase; every link will be a real server-rendered <a href>.
 */
export default function Header() {
  return (
    <header className="border-b border-rule-hairline bg-surface-base">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link
          href="/"
          className="font-heading text-lg font-bold text-ink-heading"
          aria-label={`${siteConfig.brandName} — home`}
        >
          {siteConfig.brandName}
        </Link>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-body" aria-hidden="true">
          Dubai · UAE
        </p>
      </div>
    </header>
  );
}
