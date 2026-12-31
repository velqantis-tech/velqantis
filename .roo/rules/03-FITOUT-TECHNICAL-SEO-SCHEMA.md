# FITOUT TECHNICAL SEO & SCHEMA RULES
# Location: .roo/rules/03-FITOUT-TECHNICAL-SEO-SCHEMA.md
# Applies to: ALL pages, EN + AR, plus performance gates for every phase
# Must be loaded after 02-FITOUT-SEO-GEO-AEO-MASTER.md

---

## 1. JSON-LD — GLOBAL RULES

- JSON-LD only (`application/ld+json`) — never microdata/RDFa.
- Every page references the same Organization entity: `https://www.[domain].com/#organization`.
- NAP byte-for-byte identical across all schema, footer, GBP.
- Visible content and schema text match word-for-word, **in the page's language** (AR pages get Arabic schema text).
- Never fabricate ratings, reviews, or founding dates.
- `BreadcrumbList` on every page.

---

## 2. SchemA STACKS PER PAGE TYPE

| Page | Schema stack |
|---|---|
| Sitewide (root layout) | `Organization` + `LocalBusiness` (`@id` #organization), `WebSite` |
| Homepage | `WebPage` + `ItemList` (service categories) + `BreadcrumbList` |
| Approval spoke | `Service` + `FAQPage` + `HowTo` + `BreadcrumbList` + `WebPage` |
| Works / commercial spoke | `Service` + `FAQPage` + `HowTo` (process) + `BreadcrumbList` + `WebPage` + `ImageObject` (gallery) |
| Guide | `QAPage` (single Question + acceptedAnswer) + `BreadcrumbList` + `WebPage` |
| Area / Works×Area | `WebPage` + `BreadcrumbList` (+ `Service` with `areaServed`) |
| Project | `CreativeWork` + `ImageGallery` + `VideoObject` (if embedded) + `BreadcrumbList` |
| About / Contact / Privacy | `AboutPage` / `ContactPage` / `WebPage` + `BreadcrumbList` |

Schema generators live in `src/lib/schema.ts` (organizationSchema, websiteSchema, serviceSchema, faqPageSchema, howToSchema, qaPageSchema, breadcrumbListSchema, creativeWorkSchema) — all locale-aware.

---

## 3. CANONICAL & HREFLANG (BILINGUAL — CRITICAL)

- Every page canonicalizes to **itself, in its own language**: EN page → EN URL; AR page → AR URL. Never cross-canonicalize AR→EN.
- Hreflang on EVERY page (Next.js `alternates.languages`):
  - `en-AE` → EN URL · `ar-AE` → AR URL · `x-default` → EN URL
- `BASE_URL` hardcoded as a string literal in `src/lib/constants.ts` — never derived from env/VERCEL_URL (prevents preview-domain canonical leakage).
- Single `app/sitemap.ts` with `alternates.languages` for all 400 URLs + lastmod.
- `app/robots.ts`: allow all, disallow `/api/`, point to sitemap.
- No Accept-Language auto-redirect; language switcher is the only way to switch.

---

## 4. PERFORMANCE RULES — PageSpeed INSIGHT 90+ (HARD GATE)

Every phase gate runs Lighthouse on 5 baseline URLs (mix of EN/AR, mobile + desktop). Any page type below 90 = blocking failure.

| Metric | Target | Strategy |
|---|---|---|
| LCP | < 1.5s | Inline critical CSS, priority hero image (AVIF + `fetchpriority="high"`), no render-blocking JS |
| INP | < 100ms | Minimal JS, code splitting, deferred popups/trackers |
| CLS | < 0.05 | Explicit width/height on ALL media, reserved ad/hero slots, sticky header height reserved |
| TBT | < 100ms | Lazy non-critical JS; GTM/pixels deferred; no heavy animation libs |
| Page weight | < 150KB critical (HTML+CSS+JS) | per mega plan budget |
| Images | < 200KB/page total | AVIF/WebP, responsive `srcset`, lazy below-fold |
| Fonts | < 50KB | subset latin + arabic, `display: swap` |
| Third-party | GTM container only (loads GA4/Ads/Clarity/Meta inside) | single mechanism |

Media-specific optimization rules in 06-FITOUT-MEDIA-MOTION-MASTER.md.

---

## 5. PRE-LAUNCH TECHNICAL CHECKLIST

- [ ] Unique localized titles/descriptions on all 400 URLs
- [ ] Self-referencing canonicals (per language) on all pages
- [ ] Hreflang en-AE/ar-AE/x-default validated (GSC International Targeting report clean)
- [ ] All schema valid in Rich Results Test — EN and AR
- [ ] FAQ/HowTo text matches visible content word-for-word
- [ ] sitemap includes all 400 URLs with alternates
- [ ] robots.txt correct, `/api/` disallowed
- [ ] PageSpeed ≥ 90 on 5 EN + 5 AR URLs, mobile + desktop
- [ ] No physical-direction CSS properties remaining (all converted to logical for RTL)
- [ ] 404 page with search + popular links
