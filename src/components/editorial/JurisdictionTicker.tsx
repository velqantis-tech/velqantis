import TechnicalLabel from "./TechnicalLabel";

export interface TickerItem {
  label: string;
  href: string;
}

/**
 * Jurisdiction ticker — hero-bottom row of crawlable links to the approval
 * authorities (DM · DCD · DDA · Trakhees · Emaar · Nakheel). Authority
 * acronyms stay Latin in both locales; surrounding labels localize
 * (editorial plan §6.6). Real <a href> links — no JS navigation.
 */
export default function JurisdictionTicker({
  items,
  label = "Authorities",
  ariaLabel = "Approval authorities",
}: {
  items: TickerItem[];
  label?: string;
  ariaLabel?: string;
}) {
  return (
    <nav aria-label={ariaLabel} className="border-t border-rule-hairline">
      <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3">
        <TechnicalLabel as="li" className="text-accent-primary">
          {label}
        </TechnicalLabel>
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="technical-label text-ink-body no-underline transition-colors duration-150 hover:text-accent-primary-strong"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
