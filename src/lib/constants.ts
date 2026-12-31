/**
 * Site-wide constants — hardcoded values that are NOT environment variables.
 *
 * IMPORTANT (rule 03-FITOUT-TECHNICAL-SEO-SCHEMA.md):
 * BASE_URL must stay a hardcoded string literal. Never derive it from
 * env vars or VERCEL_URL — that prevents preview-domain canonical leakage.
 *
 * Replace the [placeholder] values below when real details are confirmed.
 */

/** Primary canonical domain — every canonical URL, hreflang, schema @id, and sitemap entry uses this. */
export const BASE_URL = "https://www.[domain].com";

/** Site-wide freshness date — update only on genuine content changes (rule 02 §3). */
export const SITE_LAST_UPDATED = "2026-12-31";

/** True while BASE_URL still contains the [domain] placeholder. */
export const IS_PLACEHOLDER_DOMAIN = BASE_URL.includes("[domain]");

/**
 * NAP — Name, Address, Phone.
 * Must end up byte-for-byte identical across the footer, all JSON-LD,
 * Google Business Profile, and the contact page (rule 00 §6).
 */
export const NAP = {
  legalName: "[COMPANY LEGAL NAME]",
  tradingName: "Velqantis Interiors",
  address: "[BUILDING, STREET, AREA, DUBAI, UAE]",
  phone: "[+971XXXXXXXXX]",
  whatsapp: "[+971XXXXXXXXX]",
  email: "[email@domain]",
  leadsEmail: "[leads@domain]",
} as const;

/** Languages supported by the site. */
export const LOCALES = {
  en: { lang: "en", dir: "ltr", hreflang: "en-AE" },
  ar: { lang: "ar", dir: "rtl", hreflang: "ar-AE" },
} as const;

export type Locale = keyof typeof LOCALES;
