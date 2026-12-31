import type { ReactNode } from "react";

/**
 * Technical label primitive — 11–12px uppercase Roboto Mono with wide
 * tracking. Used for sheet numbers, scale markers, metadata, and tickers
 * (editorial plan §1.3). Decorative by default; pass meaningful text.
 */
export default function TechnicalLabel({
  children,
  className = "",
  as: Tag = "span",
}: {
  children: ReactNode;
  className?: string;
  as?: "span" | "p" | "li";
}) {
  return <Tag className={`technical-label text-ink-body ${className}`}>{children}</Tag>;
}
