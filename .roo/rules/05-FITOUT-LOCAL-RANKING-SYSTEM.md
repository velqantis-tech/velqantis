# FITOUT LOCAL RANKING SYSTEM — Dubai
# Location: .roo/rules/05-FITOUT-LOCAL-RANKING-SYSTEM.md
# Applies to: GBP, citations, reviews, area pages, local schema, all local content
# Must be loaded after 04-FITOUT-SLUGS-CATEGORIES-INTERNAL-LINKING.md

**Goal:** Rank #1 in the Google Local Pack and Google Maps for "interior fitout company Dubai", "office renovation Dubai", "apartment renovation Dubai", "villa renovation Dubai", "joinery works Dubai" and their Arabic equivalents.

---

## 1. GOOGLE BUSINESS PROFILE (GBP)

| Element | Specification |
|---|---|
| Primary category | Interior Fit Out Contractor (verify exact GBP category availability; fallback: Interior Designer) |
| Secondary categories | Carpenter, Office Renovation, Building Restoration — per services offered |
| Name | EXACT legal/trading name — no keyword stuffing (Google suspends for this) |
| NAP | Byte-for-byte identical to footer and schema |
| Services list | All 16 spokes (6 approvals + 10 works), each with description |
| Business description | 750 chars, keyword-front-loaded, one concrete differentiator |
| Posts | Weekly (EN + AR): project reveals, cost guides, approval explainers — each links to a matching site page |
| Q&A | Seed 10–15 real questions with owner answers (bilingual) |
| Photos | Real projects only; geo-tagged where possible; before/after sets |
| Attributes | Fully filled (licenses, on-site services, appointment links) |

**GBP landing pages:** each GBP service links to the matching spoke page (deep link, never the homepage).

---

## 2. CITATIONS — NAP CONSISTENCY SWEEP

Submit identical NAP (name, address, phone) to:

| Tier | Directories |
|---|---|
| Core | Google Business Profile, Bing Places, Apple Maps |
| UAE local | Yellow Pages UAE, Dubai.info, UAE Business Directory, Atninfo, UAEContacts |
| Industry | Houzz, DesignMiddleEast listings, Fitout industry directories |
| B2B | LinkedIn Company Page, Facebook Page, Instagram Business |

Rules: exact same formatting everywhere (same phone format `+971XX XXX XXXX`, same address abbreviation style). Audit quarterly with a citation tracker spreadsheet (`src/data/fact-sheets/citations.md`).

---

## 3. REVIEW ENGINE

1. **Post-handover trigger:** when a job reaches "Completed" in the client system, the client receives a review request (email via Apps Script template, pointing to the GBP review link).
2. Real reviews only — never incentivized, never fabricated (Google policy + master rule #9).
3. Reply to every review in the client's language (EN or AR) within 48 hours — replies contain service keywords naturally.
4. Target: 10+ reviews in the first 90 days, 40+ by month 6, average ≥ 4.8.

---

## 4. AREA PAGES — LOCAL ORGANIC LANDING SYSTEM

15 area pages (`/areas/{slug}`) + 60 works×area pages capture "service + area" queries:

| Page must include | Example (Business Bay) |
|---|---|
| Governing authority/developer | DM + developer NOC (e.g., in Business Bay many towers require building management NOC) |
| Typical project types in the area | Offices, retail units, restaurants |
| Unique local intro (no copy-paste between areas) | 150+ words specific to the district |
| Pricing band for the area | Indicative AED ranges (fact-sheet sourced) |
| Local proof | Project case study or "serving {area} since {year}" |
| Links | Works spokes, relevant guides, related projects |

- `Service` schema with `areaServed` on every area page.
- Area pages are linked from the footer "Areas We Serve" column and the hub `/areas`.
- Arabic area pages use the local Arabic district names (الخليج التجاري، مرسى دبي، قرية جميرا الدائرية) — researched, not transliterated.

---

## 5. LOCAL SIGNALS ON THE MAIN SITE

- `LocalBusiness` schema sitewide with `areaServed` (Dubai + list of areas), `geo` coordinates, opening hours, price range.
- Footer "Serving all of Dubai" + area links (crawlable `<a href>`).
- Contact page: embedded Google Map (lazy iframe), NAP block, WhatsApp deep link, driving/parking notes.
- Bilingual site = strong local trust signal in the UAE; Arabic pages get their own GBP posts and localized anchor sentences.

---

## 6. LOCAL KPI TRACKING (30/60/90)

| Metric | Tool | Target |
|---|---|---|
| Local Pack rank (10 keywords × 2 languages) | Manual grid check (incognito, Dubai VPN/GPS) | Top 3 by day 90 |
| GBP calls / WhatsApp taps / direction requests | GBP Insights | Baseline + growth monthly |
| Reviews count + rating | GBP | 40+ reviews, ≥4.8 by month 6 |
| Area page impressions | GSC (filter `/areas/`) | Indexed + growing clicks monthly |
| Citation consistency | Quarterly audit | 100% match |
