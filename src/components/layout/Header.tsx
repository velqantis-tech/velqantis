import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { UI, type Locale } from "@/lib/constants";
import LanguageSwitch from "@/components/layout/LanguageSwitch";

/**
 * Site header — sticky, hairline-ruled, golden & black. Locale-aware:
 * labels and links come from the UI dictionary; AR links point to /ar/.
 * The full mega menu and mobile drawer arrive in the layout phase.
 */
export default function Header({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const brandName = locale === "ar" ? siteConfig.brandNameAr : siteConfig.brandName;

  return (
    <header className="sticky top-0 z-30 border-b border-rule-hairline bg-surface-base">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <Link
          href={locale === "ar" ? "/ar" : "/"}
          className="flex items-center gap-3 font-heading text-lg font-bold text-ink-primary"
          aria-label={`${brandName} — ${t.homeAria}`}
        >
          <span aria-hidden="true" className="inline-block h-3 w-3 bg-accent-primary" />
          {brandName}
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6">
              {t.nav.map((item) => (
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

          <LanguageSwitch locale={locale} />

          <Link
            href={t.quoteHref}
            className="bg-accent-cta px-4 py-2 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-accent-cta-hover"
          >
            {t.quoteLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}
