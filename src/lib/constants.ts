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

/**
 * UI chrome dictionaries — nav, CTAs, footer (rule: EN/AR dictionaries in
 * constants.ts). Arabic is written natively, not translated word-for-word.
 * AR links point to the /ar/ route tree.
 */
export const UI = {
  en: {
    nav: [
      { href: "/fitout-approvals", label: "Approvals" },
      { href: "/fitout-works", label: "Works" },
      { href: "/guides", label: "Guides" },
      { href: "/projects", label: "Projects" },
      { href: "/areas", label: "Areas" },
    ],
    quoteLabel: "Get a Quote",
    quoteHref: "/get-a-quote",
    homeAria: "home",
    switchLabel: "العربية",
    switchAria: "Switch to Arabic",
    tagline: "Interior fitout approvals and fitout works — Dubai, United Arab Emirates.",
    socialAria: "Social media",
    footerColumns: [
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
    ],
    footerStartHeading: "Start a project",
    copyright: "All rights reserved.",
  },
  ar: {
    nav: [
      { href: "/ar/fitout-approvals", label: "الموافقات" },
      { href: "/ar/fitout-works", label: "أعمال التشطيب" },
      { href: "/ar/guides", label: "الأدلة" },
      { href: "/ar/projects", label: "المشاريع" },
      { href: "/ar/areas", label: "المناطق" },
    ],
    quoteLabel: "اطلب عرض سعر",
    quoteHref: "/ar/get-a-quote",
    homeAria: "الرئيسية",
    switchLabel: "English",
    switchAria: "التبديل إلى الإنجليزية",
    tagline: "موافقات التشطيب وأعمال التشطيب — دبي، الإمارات العربية المتحدة.",
    socialAria: "وسائل التواصل الاجتماعي",
    footerColumns: [
      {
        heading: "موافقات التشطيب",
        links: [{ href: "/ar/fitout-approvals", label: "جميع خدمات الموافقات" }],
      },
      {
        heading: "أعمال التشطيب",
        links: [{ href: "/ar/fitout-works", label: "جميع أعمال التشطيب" }],
      },
      {
        heading: "المعرفة",
        links: [
          { href: "/ar/guides", label: "الأدلة" },
          { href: "/ar/projects", label: "المشاريع" },
          { href: "/ar/areas", label: "المناطق التي نخدمها" },
        ],
      },
    ],
    footerStartHeading: "ابدأ مشروعك",
    copyright: "جميع الحقوق محفوظة.",
  },
} as const;
