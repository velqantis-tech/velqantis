# Interior Fitout Company Dubai — Bilingual (EN + AR) Mega Plan

**Status:** Draft for approval — Architect mode
**Company:** `[Company Legal Name]` (trading as `[Trading Name]`) — **placeholders until real NAP provided**
**Domain (PRIMARY):** `https://www.[domain].com`
**Location:** Dubai, UAE · **Stack:** Next.js 15 App Router · Tailwind CSS v4 · TypeScript strict
**Mission:** #1 on Google (organic + Local Pack) and AI search engines (Google AI Overviews, ChatGPT Search, Perplexity) in **both English and Arabic** for Dubai interior fitout approvals and fitout works queries.

**Scope:** 200 English pages + 200 native-Arabic mirrors = **400 URLs**, full conversion system (contextual WhatsApp, dynamic popups, multi-step quote wizard with grid selectors, Google-Sheet backend, branded email notifications), full tracking stack (GA4, GTM/gtag, Microsoft Clarity, Meta Pixel, Meta Conversions API, Google Ads, Meta Ads), custom icon set, images and video.

---

## 0. Non-Negotiables (inherited + new)

1. **One task at a time.** One file built, verified, committed — then the next. No parallel edits.
2. **Arabic is NOT a translation.** Every Arabic page is written from scratch by a native GCC Arabic SEO/GEO/AEO copywriter mindset — localized query vocabulary (Khaleeji search terms), local proof, RTL-first design. Never word-for-word translation.
3. **No fabricated numbers.** Fees, timelines, project counts, reviews come only from human-verified fact sheets in `src/data/fact-sheets/` or are marked `needs-review`.
4. **No thin pages.** Every page passes the Anti-Thin Page Contract (§5) before it counts toward the 200.
5. **Zero AI-sounding copy.** Forbidden words: "game-changer", "seamless", "unmatched", "cutting-edge", "elevate". One concrete quotable fact per 150–200 words.
6. **NAP byte-for-byte identical** across footer, all JSON-LD, Google Business Profile, and contact page.
7. **Performance floor:** PageSpeed 95+ mobile/desktop maintained at every phase gate. Popup/form/tracking UI JS never in the initial bundle.
8. **English regression gate.** After every phase that touches shared components, Lighthouse + link check on 5 baseline EN URLs. Any >2 point performance drop = blocking failure.

---

## 1. Architecture Overview

```mermaid
flowchart TD
    ROOT[Root Layout - shared head via renderSitewideHead locale]
    ROOT --> EN[English routes at root - unchanged pattern]
    ROOT --> AR[Arabic routes under /ar - separate tree]
    EN --> HOMEE[Homepage]
    EN --> HUBS[5 Hubs - approvals works guides projects areas]
    EN --> SPOKES[16 Spokes - 6 approval + 4 works + 6 commercial]
    EN --> GUIDES[90 Guides - tiered]
    EN --> AREAS[15 Area pages]
    EN --> PROJ[10 Project case studies]
    EN --> PSEO[60 Works x Area pages]
    AR --> ARMIRROR[200 Arabic mirrors - same slugs in Arabic]
    CONV[Conversion Layer] --> POP[Dynamic Popup]
    CONV --> WAPP[Contextual WhatsApp]
    CONV --> FORM[Multi-step Quote Wizard]
    TRACK[Tracking Layer] --> GTM[GTM GA4 gtag]
    TRACK --> CLARITY[Microsoft Clarity]
    TRACK --> META[Meta Pixel + CAPI]
    TRACK --> ADS[Google Ads + Meta Ads]
```

### 1.1 Route architecture (per Arabic domination reconciled plan)

- English routes live at the root (`/fitout-approvals/...`). No `/en/` prefix. No root redirect.
- Arabic routes are a physically separate tree: `src/app/ar/**` mirroring every EN route 1:1.
- **No Accept-Language auto-redirect.** Language switcher is the only way to switch. Middleware only normalizes `/ar` → `/ar/`.
- Hreflang via Next.js native `alternates.languages` metadata API on every page: `en-AE` ↔ `ar-AE` + `x-default` (EN).
- Single `app/sitemap.ts` including `alternates.languages` for all 400 URLs.
- Shared head boilerplate extracted to `src/lib/site-config.ts` → `renderSitewideHead(locale)` — prevents GTM/pixel drift between layouts.
- `BASE_URL` hardcoded as string literal (never derived from env/VERCEL_URL).
- RTL via CSS `[dir="rtl"]` selectors + Tailwind logical properties (`ms-/me-/ps-/pe-/start-/end-`). Zero JS conditionals for direction.

---

## 2. Page Inventory — 200 EN + 200 AR

### 2.1 Core & Hubs (6)
| URL | Purpose |
|---|---|
| `/` | Homepage — dual-pillar (approvals + works) |
| `/fitout-approvals` | Approvals hub |
| `/fitout-works` | Works hub |
| `/guides` | Knowledge base hub |
| `/projects` | Case studies hub |
| `/areas` | Dubai areas hub |

### 2.2 Approval spokes (6)
`/fitout-approvals/` + `dm-fitout-approval` · `dda-fitout-approval` · `dso-fitout-approval` · `self-decor-approval` · `internal-modification-approval` · `maintenance-approval`

### 2.3 Works spokes (4)
`/fitout-works/` + `joinery-works` · `office-renovation` · `apartment-renovation` · `villa-renovation`

### 2.4 Commercial spokes (6)
`/fitout-works/` + `shop-fitout` · `restaurant-fitout` · `clinic-fitout` · `salon-fitout` · `warehouse-fitout` · `office-fitout`

### 2.5 Area pages (15)
`/areas/` + business-bay · downtown-dubai · difc · jlt · dubai-marina · palm-jumeirah · jvc · arabian-ranches · dubai-hills · al-quoz · dubai-silicon-oasis · media-city-internet-city (DDA) · dubai-production-city · dubai-south · sheikh-zayed-road-corridor

### 2.6 Works × Area pages (60) — programmatic, quality-gated
4 works (`office-renovation`, `apartment-renovation`, `villa-renovation`, `joinery-works`) × 15 areas. Example: `/office-renovation/business-bay`. Each gets a unique intro, area-specific authority/developer NOC notes, and pricing band — never template-swapped filler. Built only after §2.2–2.5 rank.

### 2.7 Guides — knowledge base (90, tiered)
Every query type the client can ask, EN + AR:

**Tier 1 — Money-adjacent (25):** fitout approval process Dubai · fitout approval cost · documents for fitout approval · DM vs DDA vs DSO approvals · self decor vs fitout · landlord NOC renovation · developer NOC fitout · how long DM fitout approval takes · office renovation cost Dubai · apartment renovation cost Dubai · villa renovation cost Dubai · joinery cost per sqm · shop fitout cost · restaurant fitout approval Dubai · clinic fitout requirements DHA · salon fitout requirements · warehouse fitout approval · fitout completion certificate · fitout inspection process · maintenance vs fitout permit · Ejari trade license use mismatch · fitout contractor license requirements · fire rated materials DCD fitout · 2D drawings for approval · fitout permit renewal

**Tier 2 — Depth (35):** apartment renovation rules (what is allowed) · villa extension rules · internal wall modification rules · kitchen renovation approval · bathroom renovation approval · AC ducting modification approval · windows replacement approval · door relocation approval · flooring change rules · painting and wallpaper rules · partition wall rules · open plan conversion · mezzanine approval · staircase modification · facade modification approval · signage approval · outdoor deck pergola approval · BBQ area approval · Smart home installation approval · electrical load upgrade DEWA · plumbing modification approval · gas line approval · kitchen hood exhaust approval · grease trap requirements · disability access fitout · Al Sa'fat green building fitout · fitout waste management · contractor insurance requirements · payment plan norms · snagging fitout handover · fitout warranty rules · moving in during fitout · landlord deposit fitout · fitout noise timing rules · free zone vs mainland fitout

**Tier 3 — Segment/long-tail (30):** renovation Business Bay · renovation JLT · renovation Dubai Marina · renovation DSO · renovation Al Quoz · joinery for offices · joinery for villas · custom wardrobes Dubai · kitchen cabinets Dubai · TV wall units Dubai · reception desk design · meeting room joinery · gypsum partition vs glass partition · raised flooring office · acoustic treatment office · lighting design office · fitout trends 2026 · small office fitout ideas · studio apartment renovation · 1BHK renovation Dubai · 2BHK renovation cost · townhouse renovation Dubai · penthouse renovation · maid room conversion · balcony enclosure rules · room division apartment · kids room renovation · home office setup Dubai · shop interior design Dubai · restaurant interior design Dubai · clinic interior design Dubai

### 2.8 Project case studies (10)
`/projects/` + one per major works type × area combo (anonymized, photo gallery, scope table, timeline, approval path).

**Count:** 6 + 6 + 4 + 6 + 15 + 60 + 90 + 10 = **197 + homepage = 198 → padded to 200 with 2 extra guides.** Plus `/about-us`, `/contact-us`, `/privacy-policy`, 404 (not counted).

---

## 3. Arabic Native Copywriting System (GCC SEO/GEO/AEO)

### 3.1 What "native, not translated" means in practice
- **Keyword research per language.** Arabic pages target Khaleeji query vocabulary (e.g., تراخيص ديكور دبي، موافقة بلدية دبي للديكور، تجديد شقة دبي، نجارة داخلية دبي) — researched separately, never translated from EN keywords.
- **Arabic-script slugs** for `/ar/` routes (e.g., `/ar/موافقة-بلدية-دبي-للتشطيب`) with parity validation by stable `id`.
- **Written for extraction:** direct answer blocks in fus'a written the way a Dubai consultant speaks in formal Arabic — no literal English syntax, no translated idioms.
- Each Arabic page must independently pass the Anti-Thin contract with **Arabic-native examples** (project names, areas, authority names as used locally: بلدية دبي، دائرة الأراضي والأملاك، دائرة الصحة).
- **Numbers formatted for Arabic readers** (AED costs written as درهم/د.إ consistently with EN values — same facts, localized presentation).

### 3.2 Technical Arabic requirements
- Font: Noto Sans Arabic (400/500/700) via `next/font`, applied via CSS variable on AR layout only.
- `<html lang="ar" dir="rtl">` on Arabic layout; EN stays `lang="en"`.
- All UI chrome (nav, footer, forms, popups, CTAs, errors, email templates) has EN/AR dictionaries in `src/lib/constants.ts` + `src/data/*.ts` `ar` blocks.
- Parity script `scripts/validate-ar-parity.js` in CI — every EN page must have an AR counterpart before launch.
- `og:locale` `ar_AE` + `en_US` alternates; AR OG images with Arabic text.

---

## 4. Design System — Icons, Images, Video

### 4.1 Design tokens
Extended from the master token system: brand palette to be confirmed with `[Company]` branding; tokens defined once in `tailwind.config.ts` + CSS variables — never raw hex in components.

### 4.2 Unique icon set (custom designed)
- A custom SVG icon library `src/components/icons/` (stroke 1.75, currentColor, 24px grid) designed for fitout vocabulary: trowel, paint roller, kitchen cabinet, wardrobe, office desk, partition, drill, floor plan, hard hat, approval stamp, municipality building, fire extinguisher, ducting, joinery saw, villa, apartment tower, shopfront, restaurant booth, clinic bed, salon chair, warehouse rack.
- Icons locked after Phase 1 (like the logo system) — never modified afterwards.

### 4.3 Images
- All photography via `next/image` with explicit width/height, WebP/AVIF, lazy below-fold, descriptive Arabic + English alt text per locale.
- Per-page-type OG images (1200×630) with localized text.
- Project galleries: max ~8 images per case study, compressed (< 200KB total per page budget).

### 4.4 Video
- Short looping hero video (muted, < 2MB, poster fallback, `preload="none"`) showing fitout transformation.
- Per-works-voice embed (YouTube/Vimeo lazy facade — no third-party JS on load) showing project walkthroughs.
- Video schema (`VideoObject`) on pages that embed video.

---

## 5. Content Contracts (Anti-Thin)

### 5.1 Approval spoke (13 sections)
Direct Answer · Stats Strip (authority/timeline/mandatory-for/document count) · What is it · Who needs it · Documents table (+disclaimer) · Process steps (+`HowTo` schema) · Timeline & cost table (+disclaimer) · Top rejection reasons · Anonymized case · Why us · FAQ 5–8 (+`FAQPage` verbatim) · Related links · CTA.

### 5.2 Works / commercial spoke (11 sections)
Direct answer + H1 · Trust stats (real, verifiable) · Scope list · Process (survey → design → approval → execution → handover) · Indicative pricing table · Materials/finishes gallery · Approval linkage section (→ approval spokes) · Case study · FAQ · Related links · CTA.

### 5.3 Guide page (Q&A)
H1 = the question · 40–60 word direct answer · detail sections · tables where data-driven · links up to parent spoke/hub · `QAPage` + `BreadcrumbList` + `WebPage`.

### 5.4 Area page & Works×Area page
Jurisdiction (authority/developer/free-zone) · typical project types · unique intro · pricing band · links to works/approval spokes.

### 5.5 Project case study
Scope table · before/after gallery · timeline · approval path taken · testimonial (real only) · `ImageGallery` + `CreativeWork` schema.

---

## 6. Conversion Systems

### 6.1 Contextual WhatsApp system
- `FloatingWhatsApp` on every page (EN + AR) with a **page-specific pre-filled message**: derived from a generated `slug → service name` map (`src/lib/popup-service-names.ts`, build-time generated — never import the full data files into the client bundle).
- Arabic routes get Arabic messages; numerals and service names localized.
- Every click fires `contact_click` (method: whatsapp) + Meta `Contact` + Google Ads conversion.

### 6.2 Dynamic popup system (from dynamic-popup-implementation-plan)
- **Two-step, WhatsApp-first:** primary = one-tap `wa.me` with page-contextual message; secondary = 2-field form (name + phone).
- **Triggers with guardrails:** service pages 10s timer OR 40% scroll; home/hub 8s; guides 55% scroll OR 15s dwell (never before 12s); exit-intent desktop; scroll-up mobile. Session-capped, suppression on contact/quote pages, no dark patterns.
- UI lazy-loaded via `next/dynamic` only when a trigger fires; `PopupProvider` (~3KB) registers suppression early. Zero CLS.
- **Runtime config via GTM** (`window.__POPUP_CONFIG`) for A/B testing timings/variants without redeploys.
- Events: `popup_view`, `popup_whatsapp_click`, `popup_form_attempt`, `popup_submit_success` → GA4 `generate_lead` + Google Ads + Meta `Lead`.

### 6.3 Multi-step Quote Wizard (free-quote pattern + grid selectors)
Route: `/get-a-quote` (EN) + `/ar/get-a-quote` (AR). 6 steps, progress bar, glassmorphism card, RTL-safe:

| Step | Content | Control |
|---|---|---|
| 1 | Service — **icon grid of all 10 services** (approvals + works) with helper text | selectable cards, `aria-pressed` |
| 2 | Property type — apartment / villa / office / shop / restaurant / clinic / salon / warehouse | icon grid |
| 3 | Area — grid of 15 Dubai areas + Other | icon grid |
| 4 | Timeline — urgent / 1–2 weeks / flexible | 3 cards |
| 5 | Project details — optional textarea + budget range chips | optional |
| 6 | Contact — name, phone/WhatsApp, email (required for confirmation email) | inputs + validation |

- Grid cards: icon + bold label + helper; selected = `bg-card-bg border-brand-blue ring-2` + check badge. Mobile-first 360–390px.
- **Backend:** Google Apps Script Web App (same proven CORS contract: `Content-Type: text/plain;charset=utf-8`, JSON in `doPost`, token, `{success:true}` response):
  1. Append row to Google Sheet (all selections as columns + `source: "quote-wizard"`, locale, page URL).
  2. **Team notification email** — styled HTML to `[company email]` with full lead summary + reply-to customer.
  3. **Customer thank-you email** — custom designed HTML template (100% inline CSS, brand logo, service summary, WhatsApp button, "what happens next" 3-step block, EN + AR versions).
  4. Return JSON success → on-site success screen with WhatsApp fallback pre-filled with chosen service.

### 6.4 Email templates (designed, reusable)
- `TransactionalEmail` design system: header logo band, body card, CTA button, footer with NAP + social. Two templates: `lead-notification` (team) + `thank-you` (customer, EN/AR). Tested on Gmail/iOS/Outlook. Stored as HTML strings in the Apps Script project with inline CSS.

---

## 7. Tracking & Ads Architecture

Single funnel rule: **all events through `trackEvent()` in `src/lib/analytics.ts`** — never call gtag/fbq directly from components.

```mermaid
flowchart LR
    E[trackEvent dataLayer] --> GTM[GTM Container]
    GTM --> GA4[GA4]
    GTM --> GADS[Google Ads AW conversion]
    GTM --> CL[Clarity custom events]
    E --> MP[metaLead / metaContact direct]
    MP --> PX[Meta Pixel browser]
    FORM[Quote submit success] --> CAPI[Next.js API route - Meta Conversions API]
    CAPI --> META[Meta Events Manager deduplicated by event_id]
```

| System | Implementation |
|---|---|
| **GTM** | `GoogleTagManager` from `@next/third-parties/google` — the only container. GA4, Ads, Clarity tags configured inside GTM. |
| **GA4** | Measurement via GTM; key events: `generate_lead`, `contact_click`, `whatsapp_click`, `quote_submit_success`, `popup_submit_success`. Enhanced measurement on. |
| **gtag** | Used only inside GTM (Google Ads tag); no direct gtag.js in code. |
| **Microsoft Clarity** | Loaded via GTM; custom events mirror GA4 key events; recordings + heatmaps on quote wizard steps. |
| **Meta Pixel** | Base code (loader + `fbq init`, no inline PageView) in root layout via `next/script`; `MetaPixelTracker` fires `PageView`/`ViewContent` on route changes — mounted once (root layout only, never in AR layout — avoids double-fire). |
| **Meta Conversions API** | Next.js API route (`/api/meta-capi`) called on quote success; sends hashed `em`/`ph`, `event_id` matching the pixel event for deduplication. Requires Meta access token (open item). |
| **Google Ads** | Conversion actions for `generate_lead` (whatsapp + form) via GTM; enhanced conversions with hashed email/phone from the wizard. |
| **Meta Ads** | Standard events `PageView`, `ViewContent`, `Contact`, `Lead` + CAPI; Advanced Matching (`em`/`ph`). Custom audiences from `ViewContent` per service. |

**Event taxonomy (documented before use):** `page_view` · `view_content` (service/guide) · `cta_click` · `contact_click` (whatsapp/phone/email) · `faq_expand` · `menu_open` · `popup_*` (5 events) · `quote_step_complete` (step number) · `quote_submit_success` · `quote_submit_error` · `form_field_error` · `video_play` · `language_switch` · `project_gallery_open`.

**Privacy:** PII (email/phone) never enters the dataLayer — only direct `metaLead()`/CAPI calls with hashing. Privacy policy discloses GA4, Clarity, Meta Pixel/CAPI, Google Ads. Consent banner only if targeting EU/EEA (not required for UAE-only).

---

## 8. Technical SEO & Schema Stack

- **Metadata:** titles 50–60 chars front-loaded + `| [Brand]`; descriptions 140–160 chars with one number + CTA; unique per URL; localized per language (AR titles/descriptions written natively).
- **Schema:** sitewide `Organization` + `LocalBusiness` (`@id` `.../#organization`). Spokes: `Service` + `FAQPage` + `HowTo` + `BreadcrumbList` + `WebPage`. Guides: `QAPage` + `BreadcrumbList`. Projects: `ImageGallery`/`CreativeWork` + `VideoObject` where embedded. Area pages: `WebPage` + `BreadcrumbList`. FAQ/HowTo text matches visible content word-for-word in each language.
- **Canonicals** self-referencing per language; hreflang `en-AE`/`ar-AE`/`x-default` on every page.
- `app/sitemap.ts` (400 URLs + lastmod + alternates) · `app/robots.ts` · 404 with search + popular links · redirects map for any future consolidation.
- **AI search (AEO/GEO):** every page opens with a self-contained direct answer; tables for fees/timelines; entity-first definitions (full name + abbreviation); outbound links to official portals (DM, DDA, DSO, DCD, DHA).
- **Performance budget:** < 150KB HTML+CSS+JS critical path, images < 200KB/page, fonts < 50KB, zero render-blocking resources, TTFB < 200ms, SSG + ISR.

---

## 9. Local Ranking in Dubai — Off-Page & Knowledge Strategy

1. **Google Business Profile:** primary category Interior Fit Out Contractor / Interior Designer as applicable; all 10 services listed; Arabic services; weekly GBP posts (EN+AR); Q&A seeding with real answers; photos from projects.
2. **Local citations:** identical NAP across UAE directories (Yellow Pages UAE, Dubai directories, D&B, Bing Places, Apple Maps).
3. **Reviews engine:** post-handover WhatsApp review link workflow (real reviews only — never incentivized).
4. **Area pages + GBP local landing alignment** for Local Pack relevance across Dubai districts.
5. **Knowledge base flywheel:** 90 guides target every question clients ask (cost, rules, process, comparisons, documents) — each guide links up to a money page, capturing long-tail and feeding AI answers.
6. **Cross-domain boundary with dubaiapprovalconsultants.com:** that site owns approval-process depth; this site owns fitout-works + commercial renovation. Overlapping topics (self-decor) are differentiated by angle (execution-led vs process-led) and cross-linked selectively. No content re-publication between domains.
7. **Social:** Instagram + Pinterest (visual fitout niche), LinkedIn (B2B office fitout), TikTok/YouTube Shorts for transformation videos — all linked from footer, all used for brand queries.

---

## 10. Build Phases — Systematic, Gated Sequence

Each phase ends with a **gate**: build passes, TS clean, Lighthouse ≥ 95 on 5 baseline URLs (EN, and AR after Phase 3), phase checklist reviewed.

| Phase | Deliverables | Gate |
|---|---|---|
| **0 Foundation** | Next.js 15 init, deps (`lucide-react`, `@next/third-parties`), env, tokens, fonts (Montserrat/Roboto + Noto Sans Arabic), `site-config.ts`, hardcoded BASE_URL | build clean |
| **0.5 RTL readiness** | Tailwind logical properties conversion, `[dir=rtl]` CSS hooks, Arabic UI constants, parity script | EN regression gate |
| **1 Branding** | Logo components (LOCKED), custom icon set v1 (LOCKED), favicons, manifest | visual sign-off |
| **2 Layout** | Header + mega menus (EN/AR), Footer, MobileNav, language switcher | mobile 360–390px + desktop pass |
| **3 Analytics core** | `lib/analytics.ts`, `PageViewTracker`, GTM, Meta Pixel + tracker, Clarity via GTM, event taxonomy doc | GTM Preview + Meta Test Events verified |
| **4 Homepage EN+AR** | Hero (video), trust strip, dual pillars, featured works, process, FAQ + schema | Lighthouse ≥ 95 |
| **5 Conversion systems** | FloatingWhatsApp (contextual), popup system, quote wizard + Apps Script + email templates, CAPI route | end-to-end lead test (sheet row + 2 emails + all events) |
| **6 Data & schema layer** | `types/`, `data/approvals.ts`, `data/works.ts`, `data/guides.ts`, `data/areas.ts`, `data/projects.ts` + `-ar.ts` counterparts, `lib/schema.ts` | parity script green |
| **7 Approval spokes** | 6 EN + 6 AR pages | Rich Results valid |
| **8 Works + commercial spokes** | 10 EN + 10 AR pages | Rich Results valid |
| **9 Guides T1** | 25 EN + 25 AR | content review |
| **10 Hubs** | 5 EN + 5 AR (approvals, works, guides, projects, areas) | internal link audit |
| **11 Projects** | 10 EN + 10 AR case studies | gallery performance check |
| **12 Areas + Works×Area** | 15 + 60 EN, then AR mirrors | thin-content audit on 100% sample |
| **13 Guides T2+T3** | 65 EN + 65 AR | parity + content review |
| **14 Technical finalization** | sitemap (400 URLs), robots, hreflang audit, canonical audit, schema validation sweep | pre-launch SEO checklist |
| **15 Launch & off-page** | Vercel deploy (commit author rules), GSC + sitemap, GBP setup, citations, social profiles | live verification |
| **16 Monitoring 30/60/90** | GSC query tracking (EN+AR), AI citation checks, CAPI dedup review, A/B popup tests via GTM | monthly review report |

---

## 11. Verification & Launch Checklist (summary)

- [ ] 200 EN + 200 AR pages live, parity script green
- [ ] Unique localized titles/descriptions on all 400 URLs
- [ ] Hreflang + canonicals validated (no errors in GSC)
- [ ] FAQ/HowTo/QAPage schema valid in Rich Results Test (both languages)
- [ ] NAP identical: footer, schema, GBP, contact page
- [ ] All internal links resolve (no 404s), descriptive anchors in both languages
- [ ] Quote wizard end-to-end: sheet row, team email, customer EN/AR thank-you email, CAPI event received
- [ ] GTM/GA4/Ads/Clarity/Meta events verified once each — no double-fire on `/ar`
- [ ] Lighthouse ≥ 95 mobile + desktop on 5 EN + 5 AR URLs
- [ ] GSC sitemap submitted, GBP live, citations submitted

---

## 12. Open Items — Inputs Needed From You Before Implementation

1. **Real identity data:** company legal name, trading name, domain, phone/WhatsApp, email, office address (replaces every `[placeholder]`).
2. **Brand assets:** logo files or approval to design; brand color preferences.
3. **Fact sheets (human-verified):** DM/DDA/DSO fees + timelines + document lists; market renovation cost ranges (per sqm for office/apartment/villa/joinery).
4. **Real project data:** 10 anonymized projects with photos + video clips.
5. **Meta access token** (for Conversions API) + Meta Pixel ID; Google Ads account ID; Clarity project ID; GTM/GA4 IDs (new container, not shared with the other site).
6. **Google account** for Apps Script/Sheet email notifications.
7. **Decision:** confirm the 200-page inventory (§2) or adjust quantities per tier.
