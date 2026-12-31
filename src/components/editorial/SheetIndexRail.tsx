import TechnicalLabel from "./TechnicalLabel";

export interface SheetIndexItem {
  id: string;
  number: string;
  label: string;
}

/**
 * Sheet index rail — persistent side rail listing the page's sheets with
 * real server-rendered jump links (`<a href="#sheet-XX">`), styled as
 * physical title-block tabs (editorial plan §1.2). Desktop only; on mobile
 * the sheet title blocks inside each section carry the same information.
 */
export default function SheetIndexRail({ items }: { items: SheetIndexItem[] }) {
  return (
    <nav
      aria-label="Section index"
      className="fixed start-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block"
    >
      <ul className="flex flex-col gap-3 border-s border-rule-hairline ps-4">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="group flex items-baseline gap-2 no-underline"
            >
              <TechnicalLabel className="text-accent-primary">
                {item.number}
              </TechnicalLabel>
              <TechnicalLabel className="text-ink-body transition-colors duration-150 group-hover:text-ink-primary">
                {item.label}
              </TechnicalLabel>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
