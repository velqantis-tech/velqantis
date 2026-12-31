"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UI, type Locale } from "@/lib/constants";

/**
 * Language switch — the ONLY way to switch languages (rule: no
 * Accept-Language auto-redirect). Maps the current path to its counterpart
 * in the other language's route tree.
 */
export default function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? "/";
  const target =
    locale === "en"
      ? pathname === "/"
        ? "/ar"
        : `/ar${pathname}`
      : pathname.replace(/^\/ar(?=\/|$)/, "") || "/";

  return (
    <Link
      href={target}
      lang={locale === "en" ? "ar" : "en"}
      aria-label={UI[locale].switchAria}
      className="font-mono text-xs tracking-[0.14em] text-ink-body transition-colors duration-150 hover:text-accent-primary-strong"
    >
      {UI[locale].switchLabel}
    </Link>
  );
}
