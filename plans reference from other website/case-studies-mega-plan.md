# Case Studies Mega Plan — Real-Project Approval Case Studies (EN + AR)

**Status:** APPROVED-PENDING
**Owner:** Wasleen Approvals
**Primary Goal:** Convert real quotation data (48 client projects) into an indexed, SEO/GEO-optimized **Case Study** section that dominates E-E-A-T "Experience" signals and drives high-intent leads.
**Data Source:** `D:\Wasleen Liminal Approvals\approval calculator page\Quotations from Liminal\` — 48 `LML-QTN-*.pdf` work quotations (see Appendix A for the full file list).
**Delivery rule:** **ONE PAGE AT A TIME.** No bulk generation. English page → verify → Arabic page → verify → next.
**Owner design overrides (binding, appended 2026-09-01):** **Part 18** adds 7 universal design/content updates that apply to **every** case-study page (EN + AR) — including the Step 4.5 pilot, which must be retrofitted. Read Part 18 before implementing anything.

---

# PART 0 — NON-NEGOTIABLE CONSTRAINTS (READ FIRST, STRICTLY ENFORCED)

> These constraints override every other instruction in this repository and this plan. **RooCode must read and obey this section before writing any code.** A single violation is a blocking failure.

## 0.1 ZERO CHANGES TO EXISTING CODE — ADDITIVE-ONLY BUILD

**The Case Studies build is 100% additive.** Under NO circumstances may RooCode modify, delete, rename, or restructure any existing file, component, route, data file, tracking system, design token, or stylesheet.

**Explicitly FORBIDDEN (do not touch):**
- Existing routes: `src/app/page.tsx`, `src/app/approvals/*`, `src/app/guides/*`, `src/app/services/*`, `src/app/blog/*`, `src/app/about-us/*`, `src/app/contact-us/*`, `src/app/not-found.tsx`, `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, and the entire `src/app/ar/*` tree
- All existing components: `src/components/*` — layout (Header, Footer, MobileNav, MegaMenu), sections (StatsStrip, TrustStrip, CTA, FreeQuoteForm, WhatsApp buttons, CaseStudyBlock, etc.), blog, drawings, about, ui, analytics
- All existing data files: `src/data/*` — approvals, guides, services, blog-posts, authors, fact-sheets, pseo, etc.
- All existing libs: `src/lib/*` — analytics.ts, popup.ts, schema.ts, blog-schema.ts, constants.ts, geo.ts, locale.ts, meta-pixel.ts, etc. (EXCEPT the single allowed taxonomy-doc addition in 0.6)
- All existing types: `src/types/index.ts` — do NOT modify existing interfaces. New case-study types go in a **new** type declaration (see Part 3)
- `tailwind.config.ts`, `postcss.config.mjs`, `next.config.ts`, `tsconfig.json`, `package.json`, `.env*`
- LOCKED files: `src/components/logo/*`, `/public/favicon.*`, `/public/manifest.json`

**New files only** — everything for this build lives in:
- `src/app/case-studies/` (EN) and `src/app/ar/case-studies/` (AR) — new routes
- `src/components/case-studies/` (EN) and `src/components/case-studies/ar/` (AR) — new components
- `src/data/case-studies.ts` and `src/data/case-studies-ar.ts` — new data
- `src/lib/case-studies.ts` — the ONE new lib (schema generators + analytics helpers + hub grouping). **No parallel lib files — this is locked (addendum A.3).**
- `src/types/case-study.ts` — new types (never edit `src/types/index.ts`)

## 0.2 The GOLDEN RULE — One Task, One File, One Page at a Time

1. Complete one page. Verify it renders. Verify the build. Then proceed.
2. NEVER modify multiple files in parallel. NEVER switch between tasks mid-page.
3. If asked to "also fix X" while on Y — do not switch. Finish Y, verify, then treat X as a new task.
4. English page first, then its Arabic twin. Do not start Arabic until the English page is fully verified.
5. Never skip a verification gate to save time.

## 0.3 Design Token & Coding Rules (from .roo rules — non-negotiable)

- **NEVER use raw hex values** in any component. Use Tailwind classes mapped to the design tokens only (`bg-brand-blue`, `text-heading-text`, `bg-card-bg`, `border-border-light`, etc.).
- **NEVER use inline styles.** Tailwind CSS v4 classes only. No CSS modules, no styled-components.
- **Design tokens are LOCKED.** Do not add or change colors, fonts, spacing, radius, shadows. The Case Studies design reuses the EXISTING token system (see Part 7).
- **Semantic HTML** — `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<table>`, `<ol>`, `<ul>`. No generic `<div>` soup.
- **No JavaScript-only navigation.** Every `<a href>` is a real server-rendered link.
- **Accessibility** — every interactive element needs `aria-label` or a visible label. Respect `prefers-reduced-motion`.
- **Mobile-first** — build and test at 360–390px viewport before desktop.
- **Icons** — `lucide-react` only, `size` 20–24, `strokeWidth={1.75}`, `currentColor`. No custom SVGs outside the allowed new diagram components.
- **next/image** for all images with explicit `width`/`height` (prevents CLS). `loading="lazy"` below the fold.
- **Fonts** — `font-montserrat` for headings, Roboto for body, `font-mono` for codes/numbers. No new font imports.
- **NAP** — never hardcode. Import from `src/lib/constants.ts`. (Reading this file is allowed; modifying is not.)
- **Performance budget** — total page weight < 150KB, images < 200KB/page. No heavy animation libraries (no framer-motion, no GSAP). SVG animation only.

## 0.4 Tracking System Rules (zero interference)

- NEVER call `sendGTMEvent` or `metaLead` directly from a new component. Use `trackEvent()` from `src/lib/analytics.ts` (import-only; the file itself is untouched).
- **Event names must exist in the taxonomy BEFORE any component calls them.** New case-study events are registered in `reference details/analytics-tracking.md` (the ONLY existing file allowed to be appended) as a step BEFORE building any component (see Part 9, build step 1).
- Do NOT rename, remove, or alter existing events, categories, or the Meta Pixel bridge. Reuse existing events (`contact_click`, `quote_submit`, `quote_submit_success`, `popup_*`) where they fit.
- Do NOT wire the new pages into the existing popup allowlist unless a separate approved change says so. The popup, floating WhatsApp, and PageViewTracker are untouched; the new pages inherit pageview tracking automatically from the root layout.

## 0.5 PDF Data Extraction — Accuracy Rules (non-negotiable)

- Extract **exact** figures, dates, ref numbers, authority names, and scope items from the PDF. Never invent, round, or "approximate" a number that is present in the source.
- Every number that appears on the rendered page (fee, timeline, document counts, results) MUST be traceable to the source PDF field. Record the source ref on every case study (see Part 4 extraction sheet).
- **NEVER fabricate** statistics, metrics, outcomes, reviews, ratings, or awards that are not in the PDF or not genuinely confirmed by the owner. If a result (e.g., final approval status) is not in the PDF, mark it `status: "quoted"` and do NOT claim completion — see Part 2 consent/status rules.
- The quotation company is **LIMINAL ARC INTERIORS L.L.C**. Case studies are published under the **Wasleen Approvals** brand as the sister/consulting practice. Do NOT present the interiors entity as the publisher. All client names, addresses, and contact details are **anonymized** unless explicit consent is confirmed (see Part 2).
- If a field is ambiguous or the PDF is unreadable, **stop and ask** — never guess.

## 0.6 Allowed "touch" files (the complete, exhaustive list)

| File | Action | Purpose |
|---|---|---|
| `src/types/case-study.ts` | CREATE | New `ApprovalCaseStudy` + Arabic types |
| `src/data/case-studies.ts` | CREATE | EN case study data (one entry per quotation) |
| `src/data/case-studies-ar.ts` | CREATE | AR case study data (parity with EN) |
| `src/lib/case-studies.ts` | CREATE | Schema generators + analytics helpers + hub grouping utils |
| `src/app/case-studies/page.tsx` | CREATE | EN hub |
| `src/app/case-studies/[slug]/page.tsx` | CREATE | EN detail template |
| `src/app/ar/case-studies/page.tsx` | CREATE | AR hub |
| `src/app/ar/case-studies/[slug]/page.tsx` | CREATE | AR detail template |
| `src/components/case-studies/*` | CREATE | EN section components (hero, stats, timeline diagram, pro tip, results, faq, related, cta) |
| `src/components/case-studies/ar/*` | CREATE | AR section components |
| `src/app/sitemap.ts` | APPEND ONLY | Add case-study URLs via a new export or merged array — **must not change existing entries** |
| `reference details/analytics-tracking.md` | APPEND ONLY | Register new case-study event names (build step 1) |
| `src/app/llms.txt/route.ts`, `src/app/llms-full.txt/route.ts`, `src/app/ar/llms.txt/route.ts`, `src/app/ar/llms-full.txt/route.ts` | APPEND ONLY | Add **LIVE** case-study URLs to the AI manifests — append lines only, never rewrite existing entries, never touch `src/lib/geo.ts` (addendum A.2) |

If any implementation need falls outside this list, **STOP and escalate** — do not expand scope.

---

# PART 1 — STRATEGIC POSITIONING (SEO + GEO 2026)

## 1.1 Where case studies live

- **NOT inside `/blog`.** The blog is content marketing; case studies are a trust + conversion surface with their own consistent template.
- New dedicated section: **hub** at `/case-studies` + **detail pages** at `/case-studies/{slug}`.
- Arabic mirrors at `/ar/case-studies` and `/ar/case-studies/{slug}` (separate tree, native Arabic content — see Part 10).

```mermaid
flowchart TD
    H["/case-studies — HUB<br/>client-side filters only"]
    H --> C1["/case-studies/restaurant-fitout-jlt-dcd-approval"]
    H --> C2["/case-studies/office-fitout-difc-dda-dcd-approval"]
    H --> Cn["...one page per quotation 48 total"]

    C1 -.-> A["/approvals/dubai-civil-defense-approval"]
    C1 -.-> G["/guides/dcd-approval-requirements"]
    C1 -.-> S["/services/2d-drawings"]
    C2 -.-> A2["/approvals/dda-approval"]
    H -.-> HOME["/ (future additive Recent Projects strip)"]

    AH["/ar/case-studies — Arabic hub"] --> AC1["/ar/case-studies/{slug} (native Arabic)"]
    AC1 -.-> AA["/ar/approvals/{slug}"]
```

## 1.2 Why this wins in 2026

| Factor | Why it matters | What we do |
|---|---|---|
| E-E-A-T Experience | Google's 2026 quality rater + AI engines reward real project evidence | Every page: real project type, authority, scoped fees, honest challenge→resolution |
| GEO quotability | ChatGPT Search / Perplexity / AI Overviews quote **concrete numbers** more than prose | Numbers-first: direct answer, 4-fact stats strip, before/after tables, results chips — all server-rendered true values |
| Comparison content | AI engines heavily favor clear planned-vs-actual distinctions | Timeline & cost before/after tables on every page |
| Authority linking | Real data + official authority references build topical authority | Outbound links to official portals; inbound spiderweb to approval/guide pages |
| Freshness | Real `lastUpdated` + `dateModified` matching visible date | Never artificially bump dates |

## 1.3 Canonical & IA rules

- Canonical: self-referencing `https://www.dubaiapprovalconsultants.com/case-studies/{slug}` via Metadata API `alternates.canonical`.
- Slugs: `{project-type}-{location}-{authority}-approval` (e.g., `restaurant-fitout-jlt-dcd-approval`). Front-load the searchable noun; end with intent word.
- Hub filters are **client-side only** — they never change the URL, so no crawlable near-duplicate filtered views exist (thin-content protection). If a filter ever needs a URL, every filtered variant canonicalizes back to `/case-studies`.
- `hreflang` reciprocity: EN ↔ AR pairs (`en-AE` / `ar-AE` / `x-default`), following the existing `/ar/` pattern exactly.

---

# PART 2 — ENTITY, CONSENT & DATA STATUS (REAL CLIENT DATA — CRITICAL)

Real client data is the moat — and the risk. These rules are non-negotiable.

## 2.1 Consent & anonymization (UAE PDPL / GDPR-compatible)

| Field | Rule |
|---|---|
| Client name | Default **anonymized**: `"Confidential client — {sector}"`. Publish real name ONLY with confirmed written consent (`consentGranted: true`). |
| Company name | Same anonymization rule as client name. |
| Location | Publish area/locality (e.g., "JLT, Dubai") — fine. **Never** publish full street address, unit/office numbers, or coordinates. |
| Contact details | **Never** publish phone, email, or person names beyond an optional first name with consent. |
| Documents shown | Redact sensitive fields with the **hatched brand-blue block** (Part 7.4). Never show signatures, IDs, or license numbers. |

## 2.2 Data status — only claim what is proven

The PDFs are **work quotations**, not completion certificates. Three allowed statuses:

| Status | Meaning | Allowed claims |
|---|---|---|
| `quoted` | Only the quotation exists in source | "Engaged for X scope at AED Y" — NEVER claim "approved", "completed", or a final outcome |
| `in-progress` | Owner confirms work underway | Describe current stage; do not claim final result |
| `completed` | Owner confirms final approval received | Full challenge→solution→outcome narrative allowed |

Set `projectStatus` from the source + owner confirmation. If the owner has not confirmed, the safe default is `quoted`. The rendered page must visually reflect this status (a "Scope Engaged" vs "Approval Secured" chip) — see Part 5 stats strip. `projectStatus` (claim level) and `publishStatus` (draft/live) are **separate fields and must never share a name** (addendum A.1).

## 2.3 Brand attribution

- Quotations are issued by **LIMINAL ARC INTERIORS L.L.C**; the site publisher is **Wasleen Liminal Approval Consultants** (NAP in `src/lib/constants.ts`).
- Case studies are told as **Wasleen Approvals' client projects** (sister practice). Do NOT publish the interiors entity's letterhead, emails, or phone numbers anywhere on the page. The authority's approval is what we claim experience in — not the interiors company's contact channels.

---

# PART 3 — DATA MODEL (NEW `src/types/case-study.ts` + `src/data/case-studies.ts`)

## 3.1 `ApprovalCaseStudy` type (EN)

```ts
export interface CaseStudyImage {
  src: string;          // /images/case-studies/{slug}/{file}.webp
  alt: string;          // descriptive, never "image"
  caption?: string;
  width: number;        // explicit dims (1600x900 hero, 1200x900 in-article)
  height: number;
}

export interface CaseStudyStat {
  label: string;
  value: string;        // TRUE server-rendered value — count-up is decorative only
}

export interface CaseStudyDocumentRow {
  document: string;
  description: string;
  providedBy: "client" | "wasleen";   // who supplies it
}

export interface CaseStudyTimelineRow {
  stage: string;
  planned: string;      // dashed = proposed
  actual: string;       // solid = as-built
  note?: string;
}

export interface CaseStudyProTip {
  title: string;
  body: string;
}

export type CaseStudyStatus = "quoted" | "in-progress" | "completed";

export interface ApprovalCaseStudy {
  slug: string;
  projectTitle: string;            // H1, keyword front-loaded, <=60 chars
  seoTitle: string;                // base title; template appends " | Wasleen Approvals"
  description: string;             // 140-160 chars, one concrete number + CTA
  sourceRef: string;               // e.g. "LML/QTN/1119"
  consentGranted: boolean;
  clientLabel: string;             // anonymized or consented label
  projectStatus: CaseStudyStatus;  // honest claim level from source + owner (addendum A.1)
  authorities: string[];           // from SUBJECT
  primaryApprovalSlug: string;     // explicit `about` target -> /approvals/{slug}
  projectType: string;
  location: string;                // area only, never full address
  sector: string;
  directAnswer: string;            // 2-3 self-contained sentences (GEO-liftable)
  stats: CaseStudyStat[];          // 4 facts: authority, quoted fee, scope, status
  challenge: string;               // narrative
  solutionSteps: ProcessStep[];     // import ProcessStep READ-ONLY from src/types/index.ts:64 (addendum A.4)
  documentsTable: CaseStudyDocumentRow[];
  timelineTable: CaseStudyTimelineRow[];   // before/after
  quotedFee: string;               // e.g. "AED 14,000" — exact from PDF
  feeIncluded: string[];           // scope line items verbatim from PDF
  proTips: CaseStudyProTip[];      // max 2
  outcome: CaseStudyStat[];        // results chips (only proven claims)
  faqs: FAQItem[];                 // import FAQItem READ-ONLY from src/types/index.ts:40 (addendum A.4)
  images: CaseStudyImage[];
  relatedApprovalSlugs: string[];
  relatedGuideSlugs: string[];
  relatedCaseStudySlugs: string[];
  author: { name: string; credential: string; url: string };
  reviewedBy: { name: string; credential: string };
  publishedAt: string;             // real ISO date
  lastUpdated: string;             // real ISO date, matches visible date
  publishStatus: "draft" | "live"; // only live -> sitemap + llms.txt (addendum A.1)
}
```

> **Schema-critical fields the generator needs:** `author`, `reviewedBy`, `primaryApprovalSlug`, `publishedAt`, `lastUpdated`, `publishStatus`. These MUST be populated before `src/lib/case-studies.ts` is written.

## 3.2 Arabic model

`CaseStudyArabicContent` in `src/types/case-study.ts` mirrors the EN shape with native Arabic strings (`arTitle`, `arDirectAnswer`, `arChallenge`, `arSolutionSteps`, `arDocumentsTable`, `arTimelineTable`, `arProTips`, `arOutcome`, `arFaqs`, `arDescription`, `arPrimaryKeyword`, `arSecondaryKeywords`, `arAuthor`, `arReviewedBy`). Numeric values (fee, dates) are shared; **labels are always Arabic**.

## 3.3 Data files

- `src/data/case-studies.ts` — one `ApprovalCaseStudy` entry per quotation, **one page at a time**.
- `src/data/case-studies-ar.ts` — matching Arabic entry, same `sourceRef`, same stable `slug`. A parity check (Part 11) ensures no EN entry lacks an AR twin.
- All fields enumerated in **Part 4 extraction sheet** before writing.

---

# PART 4 — PDF EXTRACTION SPEC (one sheet per quotation)

RooCode reads each PDF (via `read_file`, which extracts PDF text) and completes an extraction sheet BEFORE writing any content. Source folder: `D:\Wasleen Liminal Approvals\approval calculator page\Quotations from Liminal\` (48 files, Appendix A).

## 4.1 Field mapping — PDF → data model

| PDF field (source) | Example (LML-QTN-1114R1) | Case-study field |
|---|---|---|
| Ref | `LML/QTN/1114R1` | `sourceRef` |
| Date | `09/06/2026` | `publishedAt` (default = this date; a predefined date is allowed ONLY if ≤ the live date, never greater — existing owner rule at `src/data/blog-posts.ts:16-18`, addendum A.6) |
| To / client | `ARABIANSEA BUSINESS CENTER` | `clientLabel` (anonymized unless consent) |
| UNIT / LOCATION | `DUBAI INTERNET CITY` | `location` (area only) |
| SUBJECT | `QUOTATION FOR DDA & DCD APPROVAL` | `authorities[]` + `projectType` + `primaryApprovalSlug` mapping |
| Scope line items + prices | `Preparing drawings as per DDA and DCD regulation — 14000 AED` | `feeIncluded[]`, `quotedFee` |
| TOTAL / AMOUNT in words | `FOURTEEN THOUSAND AED ONLY` | `quotedFee` cross-check |
| LIMITING CONDITIONS | 5 numbered items | Content context for `proTips` (e.g., "2 revisions included" from QTN-1130) |
| PAYMENT TERMS | 50/40/10 | Not published; informs `proTips` only |

## 4.2 Subject → authority/slug mapping (reference table)

| SUBJECT pattern | authorities[] | primaryApprovalSlug (verify against existing data) |
|---|---|---|
| DCD approval / DCD drawings | ["Dubai Civil Defence"] | `dubai-civil-defense-approval` |
| DDA & DCD | ["DDA","Dubai Civil Defence"] | `dda-approval` (or per page) |
| DM / municipality permit | ["Dubai Municipality"] | `dubai-municipality-building-permit` |
| DEWA / connection / NOC | ["DEWA"] | `dewa-approval` |
| Trakhees / special zones | ["Trakhees"] | per existing approval slug |
| Fit-out / trade / hospitality | mapped authority | per existing approval slug |
| Food safety | ["Dubai Municipality"] | `food-safety-approval` (if exists) |

> If a SUBJECT maps to no existing approval page, RooCode **stops and asks** — never guesses a slug. Primary keyword for H1 derives from `projectType + authority + location`, e.g. **"DDA & DCD Approval for a Business Center Fit-Out in Dubai Internet City"** (≤60 chars).

## 4.3 Content extension mandate (humanlike writing)

The PDF gives the skeleton (scope, fee, authority, location). RooCode extends it into a full case-study page with **original, human-written** narrative — never copied between pages:

- **Challenge:** plausible, specific to the project type and authority, drawn from the scope items (e.g., "as-built drawings did not match DCD fire-safety layout").
- **What we did:** expanded from the fee scope (site visit, as-built collection, DCD-regulated drawings, submission, inspection, completion) — step by step.
- **Pro Tips:** operator-level advice tied to that authority/scope (e.g., from QTN-1130's "two revisions only" clause: *file a complete drawing set to avoid revision #3 charges*).
- **FAQ:** 4–6 questions the client would ask about that approval type at that location.
- **Do NOT copy paragraphs** between pages. Each page is independently reasoned from its own quotation.
- No placeholder numbers. Every number is either from the PDF or marked as an indicative range with a disclaimer.

---

# PART 5 — PAGE TEMPLATE ANATOMY (EN + AR parity)

The template is a **new** component set under `src/components/case-studies/`. Each page renders the 13 sections below in this exact order (mirrors the approval-page 13-section discipline already established).

```mermaid
flowchart LR
    S1["1 Hero + Direct Answer"] --> S2["2 Stats Strip (4 facts)"]
    S2 --> S3["3 At-a-Glance Table"]
    S3 --> S4["4 The Challenge + Pro Tip 1"]
    S4 --> S5["5 Animated Timeline Diagram"]
    S5 --> S6["6 What We Did HowTo steps"]
    S6 --> S7["7 Documents & Requirements Table"]
    S7 --> S8["8 Timeline & Cost Before-After"]
    S8 --> S9["9 Results / Outcome chips + Pro Tip 2"]
    S9 --> S10["10 FAQ accordion"]
    S10 --> S11["11 Related case studies + approval/guide links"]
    S11 --> S12["12 CTA / Free Quote"]
    S12 --> S13["13 Schema JSON-LD"]
```

## 5.1 Section-by-section spec (SEO + GEO + E-E-A-T)

| # | Section | Component | SEO/GEO requirement |
|---|---|---|---|
| 1 | Hero + Direct Answer | `CaseStudyHero` | H1 = primary keyword. Direct answer = 2–3 self-contained sentences (what, which authority, quoted scope, projectStatus). **GEO-liftable verbatim.** Status chip (`quoted`/`in-progress`/`completed` — reads `projectStatus`). Breadcrumb above H1. `last updated` line under H1. |
| 2 | Stats Strip | `CaseStudyStats` | 4 facts — authority, quoted fee (exact from PDF), scope size, projectStatus. **TRUE values server-rendered**; count-up is a decorative overlay only. |
| 3 | At-a-Glance Table | `CaseStudyAtAGlance` | Table: Project type / Location / Authority / Quoted fee / Status / Source ref. AI-friendly `<table>` with `<th>`. |
| 4 | Challenge | `CaseStudyChallenge` | Narrative (E-E-A-T Experience). Followed by **Pro Tip 1**. |
| 5 | Animated Timeline | `CaseStudyTimeline` | Flagship diagram — full choreography in Part 6. |
| 6 | What We Did | `CaseStudySteps` | `<ol>` steps mirroring `HowTo` schema text. 60–80ms stagger fade. |
| 7 | Documents & Requirements | `CaseStudyDocuments` | Table (document / description / providedBy). Disclaimer note. Row reveal + draw-on checkmark per required doc. |
| 8 | Timeline & Cost Before/After | `CaseStudyBeforeAfter` | Two-column table — planned (dashed, brand-blue) vs actual (solid, uae-green). Data-heavy full-bleed zone. |
| 9 | Results / Outcome | `CaseStudyResults` | Metric chips (only proven claims). 80ms stagger pop-fade. Pro Tip 2 if present. |
| 10 | FAQ | `CaseStudyFAQ` | CSS-only accordion (`grid-template-rows: 0fr→1fr`). 4–6 Q&As. Visible text = FAQPage schema text. |
| 11 | Related | `CaseStudyRelated` | Related case studies (3 cards) + related approval/guide sentence-anchored links. Underline-grow hover. |
| 12 | CTA / Free Quote | `CaseStudyCta` | **Reuse existing `CTASection`/`FreeQuoteForm` components via import — no rebuild.** Placements in Part 8. |
| 13 | Schema | `CaseStudySchema` (in lib) | JSON-LD injected — Part 12. |

---

# PART 6 — ANIMATION SYSTEM (flagship timeline + cross-cutting motion)

## 6.1 Shared motion tokens (one CSS custom-property set, reused by every new component)

Define once in the new components' stylesheet (or a new `src/components/case-studies/case-studies.css` imported only by the case-study pages):

```css
:root {
  --cs-ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);      /* entrances */
  --cs-spring-pop:   cubic-bezier(0.34, 1.56, 0.64, 1);  /* pop-ins */
}
```

- Every entrance fires **once per page load** via `IntersectionObserver({ once: true })`.
- **Never re-trigger on scroll direction changes.**
- `prefers-reduced-motion: reduce` → render final state instantly, keep interactive controls (click-to-expand).

## 6.2 Timeline diagram choreography (Section 5)

1. Path draws left→right via `stroke-dashoffset` full→0 over **1.2–2s**, `--cs-ease-out-expo`, IntersectionObserver-triggered once.
2. Each node pops in (scale 0→1, ~250ms, `--cs-spring-pop`), `animation-delay` = draw fraction at which the line reaches the node's x.
3. **Red "rejected→fixed" node:** 2–3° wobble (~300ms) on entry; after ~400ms a thin **green checkmark + connecting arrow** animate in beside it — the rejection stays visible, the resolution is shown.
4. Completion: **ApprovalStamp overlay** rotates in from 15°, overshoot ease, plays once — the payoff.
5. Node click → fires `case_study_diagram_interact` and expands date/document detail. Desktop hover+click, mobile tap, **44px min touch target**.
6. **WCAG 1.4.1:** state never color-only — each node pairs fill with a glyph (green check / red × / amber pending) + text label.
7. SVG only. No JS animation libraries. `role="img"`, `aria-label` on the `<svg>`.

## 6.3 Before/after bars (Section 8) — blueprint convention

- **Planned** = dashed `brand-blue` outline; **Actual** = solid `#00843D` (uae-green) fill. Dashed = proposed, solid = as-built — the metaphor explains the data.
- **True values in SSR HTML.** Bars are decorative; the real numbers are the markup.

## 6.4 Remaining sections (restrained)

| Section | Motion |
|---|---|
| 6 What We Did | 60–80ms stagger fade/rise per `<li>`, text in DOM immediately |
| 7 Documents | Row-by-row reveal; optional draw-on checkmark per required doc |
| 9 Results | 80ms stagger pop-fade per chip |
| 10 FAQ | CSS-only accordion, icon rotates 45°→180° |
| 11 Related | Underline-grow on anchors; subtle 2px card lift |
| 12 CTA | No new motion — reuse existing CTA untouched |

---

# PART 7 — DESIGN SYSTEM (drafting-table asymmetry, blueprint precision)

## 7.1 Layout — not a blog column

```mermaid
flowchart LR
    subgraph DESKTOP["Drafting-table grid"]
        A["Narrow reading column (max ~640px)<br/>Hero, Challenge, What-We-Did, FAQ"]
        B["Sticky spec rail (260px)<br/>Authority, Location, Quoted fee, Docs count, Status"]
        C["FULL-BLEED tinted data zones<br/>Timeline diagram + Before-After bars"]
    end
    A --- B
    A --- C
```

- Narrow reading column vs wide tinted data zones is the **highest-leverage design move** — it differentiates case studies from blog posts before a word is read.
- Mobile (360–390px): spec rail → compact horizontal spec strip under hero; data zones stay full width; timeline vertical.
- Reuse the technical-drawing language already established (`DrawingSymbols`, `BlueprintGrid`, `DraftingFrame`, `ApprovalStamp` aesthetics) — **import/read them, do not modify them.**

## 7.2 Blueprint-precision rules

- **Pro Tip box:** perfectly square, right-angled, corner drafting ticks, `bg-card-bg` + `border-border-light`, amber `PRO TIP` chip (small). **No rotation, no tilt.** Precision reads as competence.
- **One accent-color rule:** amber (`cta-amber`) appears **only on CTAs**. Never on icons, hovers, chips, or charts. Its exclusivity is what makes it mean "click here."
- **Redaction blocks:** faint diagonal hatch pattern over brand-blue rectangles on sensitive document fields — a designed signature, not an apology.

---

# PART 8 — FREE QUOTE + CONVERSION

- **Reuse** existing `CTASection` (or `CTASectionArabic` for AR) and `FreeQuoteForm` via import. **Do not rebuild.**
- Placements: hero secondary CTA (`position=hero`), inline after Section 9 (`position=mid`), closing Section 12 (`position=end`).
- Events: `case_study_cta_click` with `position` param; the existing free-quote wizard emits its own `quote_*` events automatically. WhatsApp/phone/email `contact_click` flows to Meta Pixel via the existing bridge — zero extra code.
- Floating WhatsApp and the popup system remain untouched.

---

# PART 9 — TRACKING (registered BEFORE build; per-page)

## 9.1 Build-step 1 (before any component): register these events in `reference details/analytics-tracking.md`

| Event | category | Fires | params |
|---|---|---|---|
| `case_study_view` | engagement | Hero visible / 50% scroll | `case_slug`, `authority` |
| `case_study_diagram_interact` | engagement | Timeline node click/expand | `case_slug`, `node` |
| `case_study_pro_tip_view` | engagement | Pro Tip in viewport | `case_slug`, `tip` |
| `case_study_faq_open` | engagement | FAQ open | `case_slug`, `question` |
| `case_study_filter` | engagement | Hub filter applied | `facet`, `value` |
| `case_study_cta_click` | conversion | Free-quote CTA | `case_slug`, `position` |
| `case_study_related_click` | navigation | Related link/card click | `case_slug`, `target` |

Reuse (no changes): `contact_click`, `quote_step_next/back`, `quote_submit`, `quote_submit_success`, `popup_*`, pageviews via `PageViewTracker`.

## 9.2 Implementation

- All calls go through `trackEvent()` (import from `src/lib/analytics.ts`). Never direct `sendGTMEvent`.
- Pageview + Meta Pixel continue to work for the new routes automatically through the root layout and the existing bridge — no edits.

---

# PART 10 — ARABIC CONTENT (native, not translation)

Follow the existing Arabic content overhaul rules in `plans/arabic-content-overhaul-plan.md` and `plans/roocode-build-directive-for-arabic-seo-pages.md` (the directive is authoritative):

## 10.0 Pre-flight — confirm Arabic dependencies are current (addendum A.7)

Before ANY Arabic work (Steps 6–7), verify:
- `plans/roocode-build-directive-for-arabic-seo-pages.md` + `plans/arabic-content-overhaul-plan.md` are read in full and describe the current `/ar/` architecture.
- `src/app/ar/layout.tsx`, `src/data/approvals-ar.ts`, `src/data/guides-ar.ts`, `src/data/services-ar.ts` exist and their slugs match the EN approval/guide/service slugs that case-study pages link to (run `scripts/validate-ar-parity.js` or a manual slug check).
- If any Arabic dependency is missing or stale → STOP and escalate. Never assume the AR tree is current.

## 10.1 Architecture

- Arabic tree: `/ar/case-studies` + `/ar/case-studies/{slug}` under the existing `src/app/ar/` layout (`lang="ar-AE"`, `dir="rtl"`, Arabic fonts/header/footer already handled). **New pages only; no edits to the AR layout.**
- Shared logic (schema generators, data) lives in lib and is imported by both trees — not the other way around.

## 10.2 Writing mandate (native Arabic content writer, one page at a time)

- **NO word-for-word translation.** Re-write each section for a native Arabic reader: natural Gulf/MENA professional tone, first-person plural for the company ("نحن في وسلين نضمن..."), entity-first paragraphs, self-contained answers.
- Numbers: Arabic-Indic or Western Arabic digits **consistently** (per existing site convention — match what approval pages use).
- Structure parity: same 13 sections, same order, same schema types (Arabic text in FAQPage/HowTo).
- Keywords: `arPrimaryKeyword` + `arSecondaryKeywords` from the Arabic keyword map (see `plans/arabic-keyword-map.json` for patterns). H1 in Arabic, front-loaded.
- Meta title 50–60 chars, Arabic, `| وسلين` brand suffix convention per existing AR pages.
- FAQ answers 2–3 sentences, complete without context. HowTo steps mirror visible text.
- Internal links to `/ar/approvals/{slug}`, `/ar/guides/{slug}`, and sibling `/ar/case-studies/{slug}` with descriptive Arabic anchor text.
- Schema: FAQPage + HowTo text in Arabic, matching visible text word-for-word.
- **Do not** machine-translate from the EN page after it exists — write Arabic independently from the extraction sheet.

---

# PART 11 — VERIFICATION GATES (per page, EN and AR)

## 11.1 Build gate (runs after every page, EN and AR)

- [ ] `npm run build` completes with zero TypeScript errors and zero lint warnings
- [ ] New page renders all 13 sections at 360–390px and desktop
- [ ] No existing route, component, or data file was modified (git diff shows ONLY the allowed new files + the two append-only files)
- [ ] English regression: existing EN sample URLs still return 200 with unchanged title/canonical/word count (no shared-component breakage)

## 11.2 SEO / GEO / E-E-A-T gate

- [ ] Unique meta title 50–60 chars, keyword front-loaded, `| Wasleen Approvals`
- [ ] Unique meta description 140–160 chars, one concrete number + CTA
- [ ] Single H1 = primary keyword; no skipped heading levels
- [ ] Open Graph + Twitter Card present (`og:title`, `og:description`, `og:image` 1200×630, `og:url`, `og:type=article`, `twitter:card=summary_large_image`)
- [ ] One quotable fact every ~150–200 words
- [ ] `Article` + `HowTo` + `FAQPage` + `BreadcrumbList` (+ `ImageObject`) schema present and **correct** (Rich Results Test — validate correctness, NOT eligibility; FAQ/HowTo rich results no longer exist in SERPs as of 2026)
- [ ] Visible text = schema text word-for-word
- [ ] Real `publishedAt`/`lastUpdated`; `dateModified` matches visible date
- [ ] Core Web Vitals on the timeline-diagram page: **LCP < 2.5s, INP < 200ms, CLS < 0.1** (95+ PageSpeed is not sufficient alone)
- [ ] True numbers server-rendered (count-up decorative only)
- [ ] Diagram state not color-only (glyph + label)
- [ ] All images: real, descriptive alt, explicit dims, WebP, lazy below fold (final-sized blueprint placeholders permitted per Part 17.2 Image rule; never stock photos, never unredacted project photos)
- [ ] Descriptive sentence anchors on every internal link (never "click here")
- [ ] Hub filters client-side only; single canonical `/case-studies`
- [ ] Consent flag verified; no client PII published; no full addresses
- [ ] Status claims match source (`quoted` / `in-progress` / `completed` with owner confirmation)
- [ ] Page weight < 150KB; images < 200KB/page

## 11.3 Parity gate (AR)

- [ ] `src/data/case-studies.ts` and `src/data/case-studies-ar.ts` have matching entries by `sourceRef`/`slug` (parity check script or manual review)
- [ ] Arabic page is native-authored (spot-check: no English calques, entity-first, first-person plural)
- [ ] hreflang reciprocity EN ↔ AR verified
- [ ] `/ar/` internal links resolve to existing Arabic pages

---

# PART 12 — SCHEMA STACK (new `src/lib/case-studies.ts` generators)

| Type | Source | 2026 role |
|---|---|---|
| `Article` | Page content | `author` + `reviewedBy` from data; `about` → `primaryApprovalSlug` service `@id`; `isPartOf` Organization |
| `HowTo` | Section 6 | GEO/LLM step parsing — no rich result, kept for parsing |
| `FAQPage` | Section 10 | GEO/LLM Q&A parsing — no rich result, kept for parsing |
| `BreadcrumbList` | Home > Case Studies > This | 3 items |
| `ImageObject` | Each real image | `contentUrl`, `caption` |
| `Review` (optional) | Only genuine consent-quoted feedback | **Never** `AggregateRating` without verifiable counts |

All pages reference `https://www.dubaiapprovalconsultants.com/#organization`. Visible content = schema content byte-for-byte. Arabic pages emit the same types with Arabic text.

---

# PART 13 — INTERNAL LINKING SPIDERWEB (sentence anchors)

Every case study links out with descriptive sentence anchors, varied across the site:
- → parent approval page ("the Dubai Civil Defence approval process")
- → service page ("our 2D drawing and submission service")
- → guide page ("how long DCD approval typically takes")
- → related case study ("a similar JLT restaurant fit-out we handled")
- → hub + homepage

Inbound: from the hub, from related-case-study blocks within the new system, and (only if separately approved as an additive change) a homepage "Recent Projects" strip.

```mermaid
flowchart LR
    CS["/case-studies/{slug}"] --> AP1["/approvals/{primaryApprovalSlug}"]
    CS --> AP2["/approvals/{related}"]
    CS --> SV["/services/2d-drawings"]
    CS --> GU["/guides/{related-guide}"]
    CS --> CS2["/case-studies/{related}"]
    CS --> HUB["/case-studies"]
    AR["/ar/case-studies/{slug}"] --> AA1["/ar/approvals/{slug}"]
    AR --> AG["/ar/guides/{slug}"]
    AR --> AHUB["/ar/case-studies"]
```

---

# PART 14 — BUILD ORDER (gated, one page at a time)

| Step | Deliverable | Files | Gate before next |
|---|---|---|---|
| 0 | Types + taxonomy registration | `src/types/case-study.ts`; append events to `reference details/analytics-tracking.md` | Types compile; taxonomy doc lists all 7 new events |
| 1 | Schema + analytics lib | `src/lib/case-studies.ts` | No TS errors |
| 2 | Shared motion tokens + reusable primitives | `src/components/case-studies/case-studies.css`, `CaseStudyProTip`, responsive `CaseStudyTable` | Build passes |
| 3 | EN hub | `src/app/case-studies/page.tsx` | Build passes; filters client-side only |
| 4 | EN detail template (all 13 sections + timeline choreography) | `src/app/case-studies/[slug]/page.tsx` + `src/components/case-studies/*` | All gates 11.1–11.2 on a stub page |
| 4.5 | **EN PILOT — exactly ONE quotation, fully complete (Part 17)** | `src/data/case-studies.ts` (single richest-data entry, `publishStatus: "draft"`) | All 13 sections + timeline choreography + both Pro Tips + 4–6 FAQs + all 7 events firing + full schema stack + gates 11.1–11.2. **HARD STOP → owner review. No further page (EN or AR) until approval.** |
| 5 | EN pages — one quotation at a time (remaining 47) | `src/data/case-studies.ts` (entry per quotation) | Gates 11.1–11.2 per page; 48 pages total |
| 6 | AR hub + AR detail template | `src/app/ar/case-studies/*`, `src/components/case-studies/ar/*` | Build passes; RTL renders |
| 7 | **AR pages — one at a time, native Arabic** | `src/data/case-studies-ar.ts` | Gates 11.1–11.3 per page |
| 8 | Sitemap + llms.txt append + hreflang + final regression | append `src/app/sitemap.ts`; append LIVE case-study entries to the four llms route handlers | Sitemap + llms.txt/llms-full.txt include all LIVE case-study URLs; EN regression gate passes |
| 9 | Final verification | Lighthouse matrix (EN+AR), schema correctness, CWV on timeline page | All gates pass |

**Rule:** Steps 5 and 7 iterate **one page at a time**. For each: read PDF → extraction sheet → write EN data → render/verify → build → then (for step 7) write AR data → render/verify → build. Never move to the next quotation until the current one passes all gates. No page is set `publishStatus: "live"` without owner sign-off; only live pages enter sitemap + llms.txt (per the existing rule at `src/data/blog-posts.ts:12-18`).

**Part B (binding, owner addendum):** Step 4.5 builds the **single English pilot page first** — the richest-data quotation — fully complete in every respect, then **HARD STOPS** for owner review. See Part 17. Only after approval does RooCode set the pilot `publishStatus: "live"` and begin Steps 5 / 6–7.

---

# PART 15 — RULECOMPLIANCE CHECKLIST (what "everything in the rules" means)

- [x] Domain/NAP: all canonical URLs use `https://www.dubaiapprovalconsultants.com`; NAP from `src/lib/constants.ts`, never hardcoded
- [x] Design tokens only — no raw hex in new components (except the locked diagram internals if unavoidable, which reuse existing token colors)
- [x] Mobile-first, semantic HTML, real `<a href>`, accessibility, `prefers-reduced-motion`
- [x] `lucide-react` icons only, `strokeWidth={1.75}`, `currentColor`
- [x] Logo components and favicon files untouched (LOCKED)
- [x] One task / one file / one page at a time; no parallel edits
- [x] No new dependencies (no framer-motion, no GSAP) — SVG + CSS animation only
- [x] `trackEvent()` only; taxonomy-first; no PII through GTM; `metaLead` only from the real form
- [x] FAQ/HowTo schema kept for GEO/LLM parsing only — never framed as rich snippets
- [x] No fabricated data; consent-gated client PII; honest status claims
- [x] Freshness: real dates only
- [x] Additive-only; zero changes to existing routes/components/data/tracking

---

# APPENDIX A — Source PDFs (48 files, `D:\Wasleen Liminal Approvals\approval calculator page\Quotations from Liminal\`)

`LML QTN 1046.pdf`, `LML QTN 1047.pdf`, `LML-QTN-1049.pdf`, `LML-QTN-1075.pdf`, `LML-QTN-1078.pdf`, `LML-QTN-1081.pdf`, `LML-QTN-1083.pdf`, `LML-QTN-1084.pdf`, `LML-QTN-1085.pdf`, `LML-QTN-1087.pdf`, `LML-QTN-1089.pdf`, `LML-QTN-1097.pdf`, `LML-QTN-1098.pdf`, `LML-QTN-1104.pdf`, `LML-QTN-1105.pdf`, `LML-QTN-1106.pdf`, `LML-QTN-1107.pdf`, `LML-QTN-1114.pdf`, `LML-QTN-1114R1.pdf`, `LML-QTN-1115.pdf`, `LML-QTN-1118.pdf`, `LML-QTN-1119.pdf`, `LML-QTN-1119-26.pdf`, `LML-QTN-1120.pdf`, `LML-QTN-1125.pdf`, `LML-QTN-1135.pdf`, `LML-QTN-1139.pdf`, `LML-QTN-1145.pdf`, `LML-QTN-1156.pdf`, `LML-QTN-1159.pdf`, `LML-QTN-1160.pdf`, `LML-QTN-1161.pdf`, `LML-QTN-1166.pdf`, `LML-QTN-1169.pdf`, `LML-QTN-1170.pdf`, `LML-QTN-1171.pdf`, `LML-QTN-1173.pdf`, `LML-QTN-1174.pdf`, `LML-QTN-1178.pdf`, `LML-QTN-1180.pdf`, `LML-QTN-1181.pdf`, `LML-QTN-1184.pdf`, `LML-QTN-1185.pdf`, `LML-QTN-1187.pdf`, `LML-QTN-1189.pdf`, `LML-QTN-1192R1.pdf`, `LML-QTN-11123 .00.pdf`, `LML-QTN-11130.pdf`, `LML-QTN-11130 (1).pdf`, `LML QTN 1186.pdf`

**Resolved — 50 filenames = 48 case studies (addendum A.5):**

| Filenames | Verdict | Pages |
|---|---|---|
| `LML-QTN-1114.pdf` + `LML-QTN-1114R1.pdf` | ONE project — the `R1` revision is authoritative | 1 |
| `LML-QTN-11130.pdf` + `LML-QTN-11130 (1).pdf` | ONE project — compare refs/dates; the revision is authoritative | 1 |
| `LML-QTN-1119.pdf` | DIFFERENT from 1119-26 — Trakhees & DCD, "Hasthag line", Business Bay, AED 10,000 | 1 |
| `LML-QTN-1119-26.pdf` | DIFFERENT from 1119 — DCD showroom as-built drawings, SICIS FZ-LLC, Building 5 D3 Dubai, AED 4,500 | 1 |

50 filenames − 2 duplicates (1114/1114R1, 11130/11130-(1)) = **48 pages total**. Do NOT merge `LML-QTN-1119.pdf` and `LML-QTN-1119-26.pdf` — they are separate projects with separate pages.

---

# PART 16 — ESCALATION RULES

1. **Ambiguous PDF data** → stop, ask the owner. Never guess figures.
2. **Missing consent** for a real client name → anonymize (safe default). Never publish without it.
3. **Missing existing approval/guide slug** for an authority → stop, ask. Never invent a URL.
4. **Any need to modify an existing file outside the allowed list (Part 0.6)** → stop, escalate. Do not expand scope.
5. **Any gate failure** → do not proceed to the next page. Fix, re-verify, then continue.

---

# PART 17 — SINGLE PILOT PAGE PROTOCOL (BINDING — owner addendum Part B)

Build **exactly ONE English case-study detail page first**, complete in every respect, before touching any other page (EN or AR). No shortcuts, no stubs. The ONE sanctioned placeholder exception is **final-sized blueprint-style imagery** when no consent-cleared real photos exist (Image rule, Section 17.2).

## 17.1 Pilot selection — the richest-data quotation

- Review the 48 PDFs (Appendix A) and select the **single quotation with the richest, most complete data**: full scope line items, unambiguous SUBJECT/authority, clear fee, strong project-type or location variety, and enough detail to write a genuine challenge→solution→outcome story without invention.
- State the choice + rationale in the review report: quotation ref, why it is the richest, and which source fields feed which of the 13 sections.

## 17.2 Completeness bar (nothing below is optional for the pilot)

- All 13 sections render, in the exact Part 5 order.
- Full timeline choreography (Part 6): draw-on, staggered node pop-in, red→green resolution, ApprovalStamp overlay, click-to-expand.
- Both Pro Tips present and designed per Part 7.2.
- **Image rule (the ONLY placeholder exception, per B.1):** anonymized case studies will rarely have publishable jobsite photos. If no real, consent-cleared photos exist for Sections 1/7, use **final-sized placeholder imagery built from the site's existing blueprint/technical-drawing visual system** (Part 7.1 — `DrawingSymbols`, `BlueprintGrid`, `DraftingFrame`, `ApprovalStamp` aesthetics) — **import/read them, do not modify them.** NOT generic stock photography, and NEVER real-but-unredacted project photos. Placeholders carry explicit `width`/`height`, descriptive `alt`, and WebP like any image (Part 11.2 gate), so the image gates pass without stalling. Swap in real photos only if/when the owner supplies consent-cleared ones.
- 4–6 FAQs, visible text = FAQPage schema text word-for-word.
- **All 7 tracking events (Part 9.1) registered and verifiably firing** on the pilot — observed in GTM preview / network tab, not merely coded.
- Complete schema stack (Part 12): Article, HowTo, FAQPage, BreadcrumbList, ImageObject — correct, not just present.
- Every Part 11.1 and 11.2 gate passes; CWV targets met on the pilot timeline page.
- `publishStatus: "draft"` — the pilot must NOT appear in sitemap or llms.txt yet.

## 17.3 What may be built alongside the pilot (shared infrastructure only)

Only the shared, reusable pieces the pilot depends on:
- `src/types/case-study.ts` and `src/lib/case-studies.ts`
- `src/components/case-studies/*` primitives the pilot renders
- EN hub `src/app/case-studies/page.tsx` (lists the pilot)
- Taxonomy append in `reference details/analytics-tracking.md`

No other EN pages, no AR pages, no sitemap/llms.txt entries for the pilot.

## 17.4 HARD STOP — mandatory owner review

After the pilot passes all gates, **STOP**. Do not proceed to any other page. Deliver a review report:
- Pilot URL (local dev route) + slug
- Quotation chosen + why (richest-data rationale)
- B.1 checklist: every Part 17.2 item ticked with evidence
- All Part 11.1 / 11.2 gate results
- Every judgment call listed for sign-off: consent/anonymization choices, image sourcing decisions (blueprint placeholder vs real consent-cleared photos), projectStatus claims, challenge/solution narrative extensions, FAQ authorship, slug mapping

Only after owner approval may RooCode set the pilot `publishStatus: "live"` (adding its sitemap + llms.txt entries) and begin Steps 5, 6–7.

---

# PART 18 — OWNER DESIGN OVERRIDES (UNIVERSAL — APPENDED 2026-09-01)

> **Binding addendum.** The seven requirements below were issued by the owner on 2026-09-01 and apply **universally to every case-study page** (EN + AR), including the existing Step 4.5 pilot, which must be **retrofitted**. Where any item conflicts with an earlier part, **Part 18 wins for that item only**. Every other rule (additive-only build, one-task-at-a-time, visible text = schema text, design tokens except the two explicit gradient carve-outs below, NAP, accessibility, `prefers-reduced-motion`, no new dependencies) remains fully in force.

## 18.0 Conflict register (read before implementing)

| Prior rule | Override | Reconciliation |
|---|---|---|
| Part 0.3 "NEVER raw hex" | Item 1 (timeline gradient-blue boxes) + Item 3 (What We Did gradient) use explicit hex | Owner supplied exact hex for Item 3. Implement **both** gradients **only inside the new `case-studies.css`** as named `cs-` classes (never inline styles, never in component JSX). This is the sole carve-out to the no-raw-hex rule. |
| Part 2.2 honesty status (`quoted` / `in-progress` / `completed`) | Item 1 timeline status reads **"Done/Completed"**; Item 2 at-a-glance status reads **"approved/completed"** | **Owner confirmation gate (18.8):** before any page renders these labels, the owner must confirm the project is genuinely completed and the page's `projectStatus` is set to `"completed"`. Visible text must still equal schema text word-for-word. The pilot currently has `projectStatus: "quoted"` — see 18.8. |

## 18.1 Item 1 — Timeline: "Done/Completed" status, animated gradient-blue node boxes, staggered incoming animation, "Quoted LML/…" box above the line

Target: **Section 5** → [`CaseStudyTimeline.tsx`](src/components/case-studies/CaseStudyTimeline.tsx) + `case-studies.css`.

- Status payoff text reads **"Done/Completed"** (replaces the current `APPROVED` / `IN PROGRESS` / `QUOTED` stamp label for completed pages — per 18.0 gate).
- **Every node box** uses an **animated gradient-blue fill** with an **incoming animation** (scale/slide-in + subtle gradient shift). Each box's animation is **slightly different from its neighbours** — staggered `animation-delay` plus a varied gradient angle/direction — so adjacent boxes keep the **best contrast ratio**.
- The **"Quoted LML/…"** node (the quotation node carrying `sourceRef`, e.g. "Quotation issued" / LML/QTN/1114R1) is positioned **just ABOVE the whole line**, vertically separated from the track so it never touches it.
- Keep all existing hard requirements: glyph + text label (state never color-only), click-to-expand + 44px touch targets, `case_study_diagram_interact` event, mobile vertical `<ol>` fallback, `prefers-reduced-motion` renders final state instantly, SVG only.

## 18.2 Item 2 — At-a-Glance: status reads "approved/completed"

Target: **Section 3** → [`CaseStudyAtGlance.tsx`](src/components/case-studies/CaseStudyAtGlance.tsx).

- The **Status** row value shows **"approved/completed"** for completed pages (per 18.0 gate). This is a display mapping over `projectStatus`; the underlying data stays the single source of truth.

## 18.3 Item 3 — "What We Did" grid cards use the owner gradient

Target: **Section 6** → [`CaseStudySteps.tsx`](src/components/case-studies/CaseStudySteps.tsx) + `case-studies.css`.

- Each grid item's background uses **exactly** the owner-supplied gradient (implemented as a `.cs-steps-card` class in `case-studies.css` — not inline styles):

```css
background: #74ebd5; /* fallback for old browsers */
background: -webkit-linear-gradient(to right, #ACB6E5, #74ebd5); /* Chrome 10-25, Safari 5.1-6 */
background: linear-gradient(to right, #ACB6E5, #74ebd5); /* W3C, IE 10+/ Edge, Firefox 16+, Chrome 26+, Opera 12+, Safari 7+ */
```

- Text on the cards stays readable: keep `text-body-text` / `text-heading-text` and verify WCAG AA contrast on the light gradient. `shadow-card` + `rounded-md` remain.

## 18.4 Item 4 — Post-hero photo from the existing image library (never logos)

Target: new small section component (e.g., `CaseStudyPhoto`) rendered **between Section 1 (Hero) and Section 2 (Stats)** in `src/app/case-studies/[slug]/page.tsx`.

- Pick **one real photo** from the existing library — [`src/data/images.ts`](src/data/images.ts) entries with `status: "available"` only. Never logo files, never generic stock, never unredacted project photos.
- Per-case choice lives in the case-study data (`images` array) so each page can differ. Use `next/image` with explicit `width`/`height`, descriptive `alt`, WebP, `loading="lazy"` (it is below the fold).
- Pilot suggestion (owner to confirm): a DDA/DCD or fit-out-approval themed photo, e.g. `DCD-approval-consultants-in-dubai (1).webp` (1920×1080) or `interior-fit-out-approval-consultants-in-dubai.webp` (2336×1760). Caption + `ImageObject` schema updated to match (Part 12).

## 18.5 Item 5 — Stats section typewriter effect

Target: **Section 2** → [`CaseStudyStats.tsx`](src/components/case-studies/CaseStudyStats.tsx) + a new client sub-component (e.g., `CaseStudyTypewriter`).

- The four label/value pairs reveal with a **typewriter effect**, staggered per card, for:
  - **Authorities** → `DDA + DCD`
  - **Quoted fee** → `AED 14,000`
  - **Scope** → `Drawings, approval & inspection`
  - **Status** → `Quotation issued`
- **SEO gate preserved (Part 11.2 "true numbers server-rendered"):** the full value remains in the SSR DOM (a `sr-only` span holds the exact text) — crawlers and assistive tech read the complete string; the typewriter is a **decorative overlay** on the visible element.
- `prefers-reduced-motion: reduce` and no-JS fallback → full text shown instantly, no animation.
- Per-card stagger + caret; keep the existing icon + `<dl>`/`<dt>`/`<dd>` semantics and `bg-light-bg` section.

## 18.6 Item 6 — Blog-style sidebar, not always on, inside "What We Did" (desktop), mobile best-option

Target: **Section 6** → new `CaseStudySidebar.tsx` + layout change in `CaseStudySteps.tsx` (or a wrapper) + `case-studies.css`.

- Model the rail on the existing blog pattern [`ArticleSidebar.tsx`](src/components/blog/ArticleSidebar.tsx) (§5.9 sticky right rail): related approvals, related guides, related **service** links, and a small CTA card.
- **Not always on:** the sidebar renders **only when the page has related links to show**; pages with no related content omit it entirely.
- **Desktop:** two-column layout inside the "What We Did" section — the numbered steps stay in the reading column; the sidebar sits in a `lg:sticky` rail (sticky below the header).

```mermaid
flowchart LR
    subgraph DESKTOP["Section 6 - What We Did desktop layout"]
        COL["Reading column - gradient step cards"]
        RAIL["Sticky sidebar rail - related links"]
    end
    COL --- RAIL
```

- **Mobile (360–390px):** the sidebar content collapses into a compact **"Explore related approvals"** card list at the end of the "What We Did" section (no persistent sticky rail, no floating overlay). Optionally a `<details>`/accordion if the list is long.

## 18.7 Item 7 — Internal linking executed with anchor sentences to service pages

Target: **Part 13** + the narrative sections (Challenge, solution steps, Pro Tips, FAQ answers, Related).

- Weave **organic sentence-anchored links** to existing service pages into the running text — never "click here". Existing service slugs: `2d-drawings`, `3d-design-visualization`, `cad-documentation`, `approval-management`, `document-clearing`, `project-management`, `fit-outs`.
- Pilot examples: "we prepared the fit-out drawing set through our [2D drawing service](/services/2d-drawings)", "handled end-to-end via our [approval management service](/services/approval-management)", "the client's documents were consolidated with our [document clearing service](/services/document-clearing)".
- These anchors appear in: challenge narrative, step descriptions, Pro Tips, 1–2 FAQ answers, and the sidebar + Related block. Descriptive, varied anchor text; every anchor resolves to a real page.

## 18.8 Pilot retrofit + owner sign-off (BLOCKING)

- The pilot (`business-center-dda-dcd-approval`, LML/QTN/1114R1) currently has `projectStatus: "quoted"`. Items 1 & 2's labels ("Done/Completed" / "approved/completed") require **owner confirmation that this project is genuinely completed** before the pilot data may change to `projectStatus: "completed"`.
- After confirmation, the pilot data update touches: `projectStatus`, the `stats` "Status" value, `timeline` node states, at-a-glance status, hero chip, results/outcome chips, and any status text mirrored in schema — keeping **visible text = schema text** (Part 12 gate).
- Apply Items 1–7 to the pilot in **one pass** (one task at a time, per Part 0.2), then re-run all **Part 11.1 / 11.2 gates** and re-issue the **Part 17.4 HARD STOP** review with the updated pilot.
- Items 1–7 then apply universally to every future EN page (Step 5) and AR page (Steps 6–7) without further approval — they are template-level defaults.

## 18.9 Verification additions for the override set

- [ ] Timeline shows "Done/Completed" only where `projectStatus: "completed"` is owner-confirmed; gradient-blue node boxes animate with staggered, distinct incoming effects; the "Quoted LML/…" node floats above the line and never touches the track.
- [ ] At-a-Glance Status reads "approved/completed" for completed pages.
- [ ] What We Did cards use the exact `#74ebd5 → #ACB6E5` gradient; text passes AA contrast.
- [ ] One real library photo (not a logo) renders between Hero and Stats with explicit dims, descriptive alt, WebP, lazy.
- [ ] Stats reveal via typewriter with the full value still in the SSR DOM; reduced-motion shows full text instantly.
- [ ] Sidebar appears only when related links exist; desktop = sticky rail in Section 6; mobile = compact "Explore related approvals" block.
- [ ] Service-page sentence anchors woven organically into the pilot narrative; all resolve to real URLs.
- [ ] All Part 11.1 / 11.2 gates still pass on the retrofitted pilot; no existing file modified outside the Part 0.6 allowed list.

---

# PART 19 — CASE-STUDIES HUB REDESIGN + HEADER/FOOTER NAVIGATION (OWNER DESIGN OVERRIDE — APPENDED 2026-09-02)

> **Binding addendum.** The owner issued a complete design direction for the `/case-studies` main page and required the page to appear in the **site navigation (header and footer) after Blog**. The hub is rebuilt as a **project register, not a portfolio grid** — 48 individual "proof documents" (dynamic count) scannable and trustworthy at a glance. Visual reference: [`plans/case_studies_hub_mockup.html`](plans/case_studies_hub_mockup.html:1). Where Part 19 conflicts with an earlier part, **Part 19 wins for the enumerated items only**. Every other rule (design tokens, NAP, visible text = schema text, no new dependencies, `prefers-reduced-motion`, state never color-only, additive components) remains fully in force.

## 19.0 Conflict register (read before implementing)

| Prior rule | Owner requirement | Reconciliation |
|---|---|---|
| Part 0.1 / Part 0.6 forbid touching `Header.tsx`, `Footer.tsx`, `MobileNav.tsx` (they are not in the Part 0.6 allowed list) | Hub "must be included in the header and footer after the blog" | **Scoped override:** one additive insertion per file, exactly where specified in 19.9. No other lines in these files change. |
| Footer has **no Blog row** (Blog exists only in Header + MobileNav) | "After the blog" in the footer | Insert **Case Studies** in the `Company & Contact` column immediately after the `Guides & Q&A` link — the closest content-hub sibling — in [`Footer.tsx`](src/components/layout/Footer.tsx:328). No Blog row is added (out of scope). Owner sign-off required (19.12). |
| `/ar/case-studies` route does not exist; `AR.nav` has no `caseStudies` label and `src/lib/constants.ts` is LOCKED (Part 0.1) | Header/footer nav | **EN only now.** Do NOT add an Arabic nav link that would 404. Arabic nav is a separate future task that also builds the `/ar` hub and needs an Arabic label decision (19.10). |
| `quotedFee` is a display-only string (`AED 14,000` — [`src/types/case-study.ts`](src/types/case-study.ts:177)); the hub must show a **build-time combined quoted value** | Real aggregate numbers, never invented | Add an **optional numeric** `feeAmountAED?: number` to `ApprovalCaseStudy` and populate it per entry (both files are this plan's own CREATE files). The aggregate sums **only** entries where the numeric field exists. Never parse the display string. |
| Current hub cards use a **color-only** status `Badge` ([`CaseStudyHub.tsx`](src/components/case-studies/CaseStudyHub.tsx:129)) | "Status indicator that's never color-only (icon + label)" | Replace with icon + text label statuses (19.4.5). |
| `HUB_TITLE` is a hardcoded string ([`src/app/case-studies/page.tsx`](src/app/case-studies/page.tsx:23)) | Dynamic: future pages "must appear dynamically", counts derived from data | Move metadata into a `generateMetadata` that reads `caseStudies.length` — never hardcode "48". |
| Part 0.1 additive-only for pre-existing site files | Redesign the hub page/component | The hub files were **created by this plan's own build** (`src/app/case-studies/*`, `src/components/case-studies/*`, `src/data/case-studies.ts`, `src/types/case-study.ts`, `src/lib/case-studies.ts`). Editing them is normal continuation of this plan's scope, not modification of pre-existing site code. |

**Exhaustive file-touch list for Part 19** (nothing else):

| File | Action | Purpose |
|---|---|---|
| `src/components/layout/Header.tsx` | 1-line additive insert | EN nav: `Case Studies` after `Blog` (line 39). AR untouched. |
| `src/components/layout/MobileNav.tsx` | 1-line additive insert | EN nav: `Case Studies` after `Blog` (line 34). AR untouched. |
| `src/components/layout/Footer.tsx` | 1 `<li>` insert | Add `Case Studies` after `Guides & Q&A` inside `FooterContactColumn` (lines 328–332) — covers desktop Col 5 **and** the mobile accordion (which reuses the component at line 425). |
| `src/types/case-study.ts` | additive optional field | `feeAmountAED?: number` on `ApprovalCaseStudy`. |
| `src/data/case-studies.ts` | additive field values | Populate `feeAmountAED` on existing + future entries (source-exact from PDF). |
| `src/lib/case-studies.ts` | additive helpers | `AUTHORITY_SHORT_NAMES`, `aggregateHubStats()`, `distinctAreas()`, `formatAED()`, authority label maps. |
| `src/app/case-studies/page.tsx` | rewrite hub shell | New hero/direct-answer, aggregate band, left/right layout, rail, FAQ, schema stack. |
| `src/components/case-studies/CaseStudyHub.tsx` | rewrite (client island) | Project-register filter/grid orchestrator inside the left column. |
| `src/components/case-studies/case-studies.css` | APPEND ONLY | All new `.cs-hub-*` / `.cs-file-*` / `.cs-drawer-*` classes. |
| New components under `src/components/case-studies/` | CREATE | `HubAggregateBand.tsx`, `HubAuthorityRail.tsx`, `HubFreshnessStrip.tsx`, `CaseStudyFileCard.tsx`, `HubCtaTile.tsx`, `HubRelatedSidebar.tsx`, `HubFaq.tsx`, `HubDrawer.tsx` (+ any tiny helpers). |
| `reference details/analytics-tracking.md` | APPEND ONLY | Register the three new hub events (19.7) **before** any component calls them (Part 0.4). |

## 19.1 Hub philosophy — project register, not portfolio grid

- The hub's job differs from a detail page: it makes up to 48 individual **proof documents** scannable and trustworthy at a glance. It must never read as a generic blog index or a card-grid template.
- **Typography does the selling — no photography.** 48 cards × images would blow the <150KB page budget (Part 0.3). A purely typographic + iconographic dossier look reads as an engineering register, not a marketing gallery. The only non-typographic visual is the faint blueprint-grid watermark (19.2 Z0).
- **Numbers first, prose second** (GEO rule from Part 1.2): the hero opens with a direct-answer sentence and a build-time aggregate band before any card appears.
- **Anonymization is a visible signature**, not a footnote: every anonymized card carries a redaction glyph + `Confidential client — {sector}` (19.4.5).
- **Every number on the hub is server-rendered true value** (Part 11.2 gate). Decorative count-up/typewriter may overlay but the full value stays in the SSR DOM (`sr-only`), matching Part 18.5's gate.
- Card order default = newest `lastUpdated` first.

```mermaid
flowchart TD
    subgraph EN["/case-studies - project register"]
        HERO["Z1 Hero + direct-answer sentence"]
        STATS["Z2 Aggregate band - 4 mono stat tiles"]
        RAIL["Z3 Authority quick-jump pills with mono counts"]
        FRESH["Z4 Freshness strip - recently updated"]
        GRID["Z5 File-stamped card grid + Z6 amber CTA tiles"]
        EMPTY["Z8 Smart empty state"]
        FAQ["Z10 FAQ accordion + FAQPage schema"]
        HERO --> STATS --> RAIL --> FRESH --> GRID --> FAQ
        GRID -- zero results --> EMPTY
    end
    subgraph SIDE["Z7 Related-pages rail - sticky on desktop"]
        BOX1["Popular approvals"]
        BOX2["Guides and Q&A"]
        BOX3["Services"]
        BOX4["CTA card"]
    end
    GRID -. right column .-> SIDE
    GRID -- real hrefs --> A["approval pages + hubs"]
```

## 19.2 Hub page anatomy (zone-by-zone)

Order and responsibility on the server page ([`src/app/case-studies/page.tsx`](src/app/case-studies/page.tsx:47)); the client hub lives in the left column.

**Z0 — Watermark.** Full-bleed, extremely faint blueprint grid behind the whole hub (`opacity` ≈ 0.04, `pointer-events-none`, `aria-hidden`). Implement as a new `.cs-hub-grid-bg` class appended to `case-studies.css` (repeating-linear-gradient like the existing grid at line 609) — **do not** import the about `BlueprintGrid` component (it depends on `--about-*` theme tokens + `about.css`).

**Z1 — Hero.** Brand-blue band (keep current colour, [`page.tsx:79`](src/app/case-studies/page.tsx:79)) but restructured:
- Eyebrow (mono, uppercase, tracking): `PROJECT REGISTER — REAL DUBAI APPROVALS`.
- H1: `Dubai Approval Case Studies` (keep keyword; one H1 only).
- **Direct-answer sentence** (visible, GEO-liftable, self-contained): e.g. — *"This register documents {count} real Dubai approval projects Wasleen scoped for clients across {authorityCount} authorities and {areaCount} areas, with exact fees, timelines and outcomes on every file."* — with `{count}` etc. injected from the build-time aggregate. Makes sense with zero surrounding context.
- Sub-copy: anonymisation note ("Clients shown anonymously for privacy") + `Last updated: {date}` (already derived at line 51).

**Z2 — Aggregate band** (`HubAggregateBand`, server): four stat tiles on `bg-light-bg` / card surface, each `icon` (lucide) + `<dt>` label + mono `<dd>` value:
| Tile | Derivation (build-time from `caseStudies`) |
|---|---|
| Projects scoped | `caseStudies.length` (rendered count) |
| Authorities covered | unique count across all `authorities[]` (via `AUTHORITY_SHORT_NAMES`) |
| Quoted value | `sum(feeAmountAED)` formatted via `formatAED` — only entries with the numeric field; show `AED —` if none yet |
| Areas served | `distinctAreas(caseStudies)` (normalised localities) |

Optional decorative count-up on the two numeric tiles via a tiny client sub-component; **full values stay in SSR DOM** (`sr-only` + visible static fallback), reduced-motion renders instantly (mirror Part 18.5 gate).

**Z3 — Authority quick-jump row** (`HubAuthorityRail`, client): a horizontal, scrollable pill row (no wrapping buttons at 360px): `All ({count})` then one pill per authority `DCD / DDA / Municipality / DEWA / Trakhees / ...` with a **mono count** (`DCD · 22`). Pills are **client-side only** (no URL change — near-duplicate protection, Part 1.3). `aria-pressed` on the active pill. Fires `case_study_hub_authority_jump`.

**Z4 — Freshness strip** (`HubFreshnessStrip`, server): above the main grid, a row `Recently updated` listing top 4 entries by `lastUpdated` desc — mono date + `sourceRef` + title link + tiny status glyph. Purpose: visible freshness/E-E-A-T signal + "this register moves".

**Z5 — File-stamped card grid + Z6 amber CTA tiles** (client `CaseStudyHub`): the register grid. See 19.4 for the card spec and 19.4.6 for the CTA-tile cadence.

**Z7 — Related-pages rail** (`HubRelatedSidebar`, server): right-hand column (sticky below header on `lg`), "side boxes for related pages" modelled on the blog [`ArticleSidebar.tsx`](src/components/blog/ArticleSidebar.tsx:45): three link boxes (Popular approvals / Guides & Q&A / Services) + a small CTA card. Real `<a>` links. On mobile the rail stacks after the grid (no floating overlay).

**Z8 — Smart empty state** (client): when a filter set returns zero, show the drawer state + a suggestion to the **nearest populated facet** (e.g. *"No DEWA-only projects yet — try Dubai Civil Defence, 22 projects"*) with a button that applies it. Fires `case_study_hub_empty_suggest`. See 19.4.7.

**Z9 — Mobile filters.** Desktop shows the pill row (Z3) plus a compact `<details>` "All filters" with the five facet selects (existing `buildCaseStudyFilterOptions`). Below `md`, collapse everything into a single **`Filter` pill** (icon + active-count) that opens a **bottom drawer** (19.4.8). No wrapping button rows at 360px.

**Z10 — SEO/trust block** (`HubFaq`, server): below the register, a "How to read this register" short paragraph + **hub-level FAQ** (5–6 items, `<details>`-style accordion). Visible text = `FAQPage` schema text word-for-word (Part 12 gate). Plus the real-href "Authorities covered" link row (each authority → its `/approvals/{primaryApprovalSlug}` page) so crawlers get topical links even though the pills are client-side.

**Z11 — Metadata, schema & tracking.** `generateMetadata` from data (19.6); schema stack = `WebPage` + `BreadcrumbList` (existing, [`page.tsx:54`](src/app/case-studies/page.tsx:54)) + **`FAQPage`** (new) + optional `ItemList` of live case-study URLs. Analytics per 19.7.

## 19.3 Layout skeleton

```
<section Z0 .cs-hub-bg>
  Z1 hero (server)
  <div .cs-hub-main max-w-7xl>
    Z2 aggregate band (server)
    <div lg:grid-cols-[minmax(0,1fr)_300px] items-start gap-10>
      <div (left column)>
        Z3 authority rail (client)
        Z4 freshness strip (server)
        Z5/Z6 register grid (client CaseStudyHub)
        Z8 empty state (inside client)
      </div>
      <aside (right column) lg:sticky top-24>
        Z7 related rail (server)
      </aside>
    </div>
    Z10 FAQ + authority links (server)
  </div>
  CTA section (existing CTASection)
</section>
```

## 19.4 Component spec — RooCode section-by-section

General: server components by default; only `CaseStudyHub`, `HubAuthorityRail`, `HubDrawer`, the count-up overlay and the FAQ accordion are `"use client"`. Icons `lucide-react`, `size` 20–24, `strokeWidth={1.75}`, `currentColor`. All new classes appended to `case-studies.css`. Reveals reuse the existing once-only system (`.cs-reveal` / `.cs-stagger` + `.cs-is-visible`, [`case-studies.css:155`](src/components/case-studies/case-studies.css:155)) via the existing [`CaseStudyReveal.tsx`](src/components/case-studies/CaseStudyReveal.tsx:32) wrapper.

### 19.4.1 `HubHero` (server — kept inline in `page.tsx` if preferred)
Props: `{ count: number; authorityCount: number; areaCount: number; lastUpdated: string }`.
Classes: `bg-brand-blue text-white`, inner `max-w-7xl mx-auto px-4 py-12 md:px-8 md:py-16`; eyebrow `font-mono text-caption uppercase tracking-widest text-white/60`; H1 `font-montserrat text-h1 font-bold`; answer `<p className="max-w-3xl text-body-lg text-white/80">`; footnote `text-body-sm text-white/60`.
State: static (server). Reduced-motion n/a.

### 19.4.2 `HubAggregateBand` (server)
Props: `{ projects: number; authorities: number; valueLabel: string; areas: number }`.
Markup: `<section aria-label="Register totals">` → `<dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">`; each tile `<div className="cs-stat-tile rounded-md border border-border-light bg-white p-5 shadow-card">` with icon, `<dt className="sr-only">Label</dt>`, visible label `text-caption uppercase tracking-wide text-body-text/70`, `<dd className="font-mono text-h3 font-medium text-brand-blue">`.
Decorative count-up: optional tiny client `<HubCountUp value={projects} label="Projects scoped" />`; full number in a `sr-only` span; `prefers-reduced-motion` → render full instantly.

### 19.4.3 `HubAuthorityRail` (client)
Props: `{ active: string | null; onSelect: (authority: string | null) => void; counts: { key: string; label: string; count: number }[] }`.
Behaviour: filter-state lives in `CaseStudyHub`; rail renders pills. Each pill `<button aria-pressed={active===key}>` in a `.cs-pill-row` that is `flex gap-2 overflow-x-auto pb-2` (horizontal scroll, no wrap) `md:flex-wrap md:overflow-visible`. Pill classes: `inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-body-sm`; active = `border-brand-blue bg-brand-blue text-white`, inactive = `border-border-light bg-white text-body-text hover:border-brand-blue`. Count `font-mono`. `All` pill first. Fire `trackCaseStudyHubAuthorityJump` on select.

### 19.4.4 `HubFreshnessStrip` (server)
Props: `{ recent: { slug; projectTitle; sourceRef; lastUpdated; projectStatus }[] }` (top 4 by date).
Markup: `<section aria-labelledby="recently-updated">`, header row `flex items-center gap-2` (lucide `Clock3`) + H2 `text-h4 font-montserrat font-bold text-heading-text` + `View register` link to `/case-studies`. List `flex gap-3 overflow-x-auto` of compact items: mono `lastUpdated` + `<Link href=/case-studies/{slug}>` title + `sourceRef` in `font-mono text-caption`. `.cs-underline-grow` on the title links.

### 19.4.5 `CaseStudyFileCard` — file-stamped card (server; rendered by the client hub)
Props: `{ study: ApprovalCaseStudy; index: number }`. Inputs mapped: `sourceRef`, `authorities` (shortened), `projectStatus`, `projectTitle`, `description`, `quotedFee`, `location`, `projectType`, `lastUpdated`, `clientLabel`, `consentGranted`, `slug`.

Markup/classes (a stamped dossier card, not a blog thumbnail):
```
<article className="cs-file-card cs-card-lift group flex h-full flex-col rounded-md
                    border border-border-light bg-white p-6 shadow-card">
  <header row: mono sourceRef + authority chip>
    <span className="cs-file-ref font-mono text-caption text-body-text/70"
          with small lucide FileText aria-hidden> LML/QTN/1114R1 </span>
    <span className="cs-file-auth rounded-sm border border-border-light px-1.5 py-0.5
                     text-caption font-medium text-heading-text"> DCD · DDA </span>
  </header>
  <p status icon+label never color-only>
    <CheckCircle2 className="text-success-green" size=16/> Approved / Completed
    or CircleDot amber "In progress" / FileClock outline "Quote issued"
  </p>
  <h3><Link href=/case-studies/{slug} className="cs-underline-grow ..."> title </Link></h3>
  <p className="line-clamp-2 text-body-sm text-body-text/80"> description </p>
  <p headline stat mono brand-blue text-h4> AED 14,000 </p>
  <dl mini meta rows: MapPin location / Briefcase projectType / CalendarClock lastUpdated>
  file rule (dashed quote → solid build) + captions
  <footer redaction glyph + client + view link>
</article>
```

- **Mono source ref** in the top-left corner like a file number; **authority chip** top-right (`AUTHORITY_SHORT_NAMES`: `Dubai Civil Defence→DCD`, `Dubai Municipality→DM`, `Trakhees`, `Nakheel`, `RTA`, `DEWA`, `DDA`; show ≤2, then `+N`).
- **Headline stat** = `quotedFee` in `font-mono text-h4 font-medium text-brand-blue` — the actual fee, not "read more". If `quotedFee` is absent, fall back to `projectType`.
- **Status = icon + text label, never colour-only** (maps from `projectStatus`; label text must match the detail-page mapping, e.g. `completed → "Approved / Completed"`).
- **File rule** echoing Part 6.3: one flex row, two segments — `span.cs-rule--quote` (`border-t border-dashed border-brand-blue`, grows on hover) labelled mono `quotation`, and `span.cs-rule--build` (`border-t border-solid border-success-green`, width scales with claim level) labelled with the status caption. Divider text in `font-mono text-caption`.
- **Anonymisation signature**: `consentGranted === false` renders a small `EyeOff` glyph (`size` 16, subtle `text-body-text/50`, wobbles on hover via existing `cs-wobble` keyframe [`case-studies.css:78`](src/components/case-studies/case-studies.css:78)) + `Confidential client — {sector}` truncated with `title` attr. `consentGranted === true` shows a small `CheckCircle2` + the consented `clientLabel`.
- **Hover/focus (never the only signal):** lift via existing `.cs-card-lift` ([`case-studies.css:590`](src/components/case-studies/case-studies.css:590)); a top accent bar `.cs-file-accent::before` scales in `start`-ward in `brand-blue`; `cs-underline-grow` on the title; the `View story →` arrow (lucide `ArrowRight`) translates `+4px`; redaction glyph wobbles. `:focus-visible` on the card link shows `ring-2 ring-brand-blue`. All motion behind `prefers-reduced-motion` guard.

### 19.4.6 Amber CTA tile (`HubCtaTile`, server) — guards the amber-only-CTA rule
- Inserted **inside the grid rhythm** every 6 cards (i.e. after every 6th card, a tile occupies the next grid cell; cadence stays in the 6–9 range the owner set). Deterministic in the client hub's array builder; **never** allow the tile to land as the only cell of a short final row (if fewer than ~3 cards remain after the last card, append the tile after the grid instead).
- Same footprint as a card; visual = **amber pattern-break**: `bg-cta-amber text-white` (plus the dark hover `hover:bg-cta-amber-hover`). Title `font-montserrat text-h4 font-bold`, one line of `text-body-sm text-white/90`, CTA `btn`-style links: `Get a free quote` → `/free-quote` and `Call +971 56 764 8220` → `tel:` (real anchors). Fires `case_study_hub_cta` with `position: "pattern-break-tile"`.

### 19.4.7 Smart empty state (`HubEmptyState`, client)
Props: `{ suggestion: { authority: string; count: number } | null; onApply: () => void; onClear: () => void }`.
- Zero-result message: `No projects match those filters.`
- **Nearest populated facet**: when only one authority is filtered out of existence, suggest the highest-count alternative authority (computed from the data): *"No {emptyAuthority} projects yet — try {suggestedAuthority}, {count} projects."* Button `Apply {suggestedAuthority}` calls `onApply` (sets that authority, fires `case_study_hub_empty_suggest`). Plus the existing `Clear all` affordance.

### 19.4.8 Mobile bottom drawer (`HubDrawer`, client)
- Desktop (`md+`): facet selects live in a compact `<details>` labelled `All filters` (uses existing `buildCaseStudyFilterOptions` / `filterCaseStudies`, [`src/lib/case-studies.ts`](src/lib/case-studies.ts:352)).
- Mobile (<`md`): a single **`Filter`** pill (`SlidersHorizontal` icon, label, active-count badge) above the grid. Press opens a **bottom drawer**: fixed overlay + slide-up panel (`role="dialog"`, `aria-modal`, labelled). Contents in order: authority quick-jump list (with counts, same behaviour as Z3) → five facet `<select>`s → `Clear all`. Close via backdrop tap, `Close` button, or `Escape`; focus moves into the panel on open and returns on close; body scroll locked while open; 44px touch targets. No new dependencies — plain React state + the existing event `trackCaseStudyFilter`.

### 19.4.9 `HubRelatedSidebar` (server) — "side boxes for related pages"
Props: `{ approvalLinks; guideLinks; serviceLinks; }` (driven by `related*Slugs` unions or curated hub-level links).
Markup modelled on [`ArticleSidebar.tsx`](src/components/blog/ArticleSidebar.tsx:139) `.sidebar-*` classes but namespaced `.cs-rail-*`:
- Box 1 **Popular approvals** → `/approvals` + top approval pages (`/approvals/dubai-civil-defense-approval`, `/approvals/dda-approval`, `/approvals/dubai-municipality-building-permit`, `/approvals/dewa-load-enhancement`, `/approvals/nakheel-developer-approval`).
- Box 2 **Guides & Q&A** → `/guides` + 2 relevant guides.
- Box 3 **Services** → `/services` hub + `/services/2d-drawings`, `/services/approval-management`.
- Box 4 small **CTA card** (non-amber, `bg-card-bg`): "Need this approval done?" + link to `/free-quote` (existing pattern).
Each row: icon + descriptive anchor (no "click here"), `.cs-underline-grow`, `aria-label` where icon-only.

### 19.4.10 `HubFaq` (server) — hub-level FAQ + authority links
5–6 honest, hub-scoped Q&As (examples below). `<details>`-style accordion; **visible answer text = `FAQPage` schema text word-for-word**. Tracked `case_study_faq_open` on toggle (existing event) if wiring is trivial; otherwise no event here.
Draft FAQs (editable at build): (1) Are these real approval projects? (2) Why are the clients anonymous? (3) Which authorities appear in the register? (4) Can I see the exact fees and timelines? (5) Will you take on a similar project? (6) How current is this register? — the last answer ends with the real `lastUpdated` date from data.
Below the FAQ, the **"Authorities covered"** real-link row (crawlable): `DCD · DDA · DM · DEWA · Trakhees · RTA · Nakheel` each linking to its canonical approval page — this reconciles client-side pills (Z3) with crawler-friendly topical links.

## 19.5 New CSS inventory (append-only to `case-studies.css`)
`.cs-hub-bg`, `.cs-hub-main`, `.cs-stat-tile`, `.cs-pill-row`, `.cs-file-card`, `.cs-file-accent`, `.cs-file-ref`, `.cs-file-auth`, `.cs-file-rule`, `.cs-rule--quote`, `.cs-rule--build`, `.cs-headline-fee`, `.cs-file-status`, `.cs-redact`, `.cs-cta-tile`, `.cs-rail`, `.cs-rail-box`, `.cs-fresh-row`, `.cs-fresh-item`, `.cs-empty-hint`, `.cs-filter-pill`, `.cs-drawer`, `.cs-drawer-backdrop`, `.cs-drawer-panel`, `.cs-faq`, plus the existing reveal/stagger/reduced-motion guards and a `@media (prefers-reduced-motion: reduce)` block that snaps everything to final state. No new tokens, no raw hex in JSX (all colour via Tailwind token classes).

## 19.6 Build-time aggregation & dynamic metadata
- **Hub counts derive from the exported `caseStudies` array** (rendered count = array length; current behaviour — see 19.12 decision on a `publishStatus` gate). When new entries are added (target 48), every count, authority pill, freshness item, FAQ "current" date and the register grid update automatically. **No code change needed for future pages** — this satisfies "new pages under this page must appear dynamically".
- `generateMetadata` returns `title: `Case Studies | {count} Real Dubai Approval Projects | Wasleen`` (≤60 chars at current lengths) and a 140–160-char description with one concrete number + CTA. Do **not** hardcode 48.
- Add helpers to `src/lib/case-studies.ts`: `AUTHORITY_SHORT_NAMES`, `aggregateHubStats(caseStudies)` → `{ projects, authorities, valueLabel, areas }`, `distinctAreas(caseStudies)` (case-insensitive, strip a trailing `, Dubai` so `Dubai` and `Al Quoz, Dubai` are one area family — note in 19.12), `formatAED(n)`.

## 19.7 Analytics additions (register in `reference details/analytics-tracking.md` BEFORE building — Part 0.4)
| New event | Payload | Fires when |
|---|---|---|
| `case_study_hub_authority_jump` | `{ authority }` | Authority pill selected in Z3 / mobile drawer |
| `case_study_hub_cta` | `{ position }` | Hub CTA tile / rail CTA (`pattern-break-tile`, `rail-card`) |
| `case_study_hub_empty_suggest` | `{ suggested_authority }` | Smart-empty suggestion applied |

Reuse existing: `case_study_filter` (facet selects + clear), `case_study_faq_open` (FAQ toggles), and the popup/WhatsApp/quote events where they fit. All calls go through `trackEvent()` from `src/lib/analytics.ts` — never `sendGTMEvent` directly (Part 0.4).

## 19.8 SEO / GEO / E-E-A-T for the hub
- **GEO:** the Z1 direct-answer sentence + Z2 aggregate numbers are the most-quoted content; ensure they are plain, self-contained prose with real SSR numbers (Part 1.2, Part 11.2 gate).
- **Freshness:** Z4 + visible `Last updated` + `dateModified` in `WebPage` schema all match (Part 12 gate).
- **Internal linking:** every card anchors its detail page with a descriptive title link; the rail + authority row + FAQ weave real links to approval/guide/service hubs. No `click here`.
- **Schema stack** (RULE 3 — one JSON-LD script per object): existing `WebPage` + `BreadcrumbList`; add `FAQPage` (text = visible FAQ) and optional `ItemList` of live case-study URLs (server-rendered, stable order).
- **Meta/OG/Twitter** per Part 19.6; `canonical` self-referencing + `hreflang` EN↔AR unchanged (the `/ar/case-studies` pair arrives with the future AR hub task).

## 19.9 Navigation override — exact insertion points (EN only)
| File | Anchor | Insert |
|---|---|---|
| [`Header.tsx`](src/components/layout/Header.tsx:39) EN `getNavItems` | after `{ label: "Blog", href: "/blog" },` | `{ label: "Case Studies", href: "/case-studies" },` |
| [`MobileNav.tsx`](src/components/layout/MobileNav.tsx:34) EN `getNavLinks` | after `{ label: "Blog", href: "/blog" },` | `{ label: "Case Studies", href: "/case-studies" },` |
| [`Footer.tsx`](src/components/layout/Footer.tsx:328) `FooterContactColumn` | after the `Guides & Q&A` `<li>` (lines 328–332) | new `<li><Link href={`${prefix}/case-studies`} ...>Case Studies</Link></li>` with the same `text-body-sm text-white/70 hover:text-white transition-colors` classes |

The single Footer edit covers desktop Col 5 and the mobile accordion (both render `FooterContactColumn`). Arabic arrays are **not** touched (no `/ar/case-studies` route yet — see 19.10). Verify Header/MobileNav/Footer render at 360px and desktop after the change (Part 2.7-style gate).

## 19.10 Arabic & dynamic future sub-pages
- **Deferred AR task (new plan step, not part of this build):** build `/ar/case-studies` hub + `/ar/case-studies/{slug}` pages, add an Arabic label (e.g. `caseStudies: "دراسات الحالة"`) to `AR.nav`, then insert the AR nav rows in Header/MobileNav/Footer mirroring 19.9. Until that task, no AR link exists — no 404s.
- **Dynamic growth:** any new entry appended to `src/data/case-studies.ts` automatically appears in the register grid, aggregate band, authority counts and freshness strip. Sub-pages under `/case-studies/{slug}` render from the same array (already dynamic). No further hub code changes required when the remaining quotations are published.

## 19.11 Verification additions for Part 19
- [ ] `Case Studies` appears in Header (desktop + mobile) and Footer (desktop + mobile) after `Blog` / after `Guides & Q&A`, EN only; AR nav unchanged; no other lines in those three files changed.
- [ ] Header/MobileNav/Footer still render correctly at 360px and desktop; no hydration errors.
- [ ] Hub opens with a direct-answer sentence and a 4-tile aggregate band whose numbers equal the `caseStudies` array at build time (verify against the data; nothing hardcoded as 48).
- [ ] Cards show mono `sourceRef`, shortened authority chip, mono headline fee, icon+label status (never colour-only), dashed→solid file rule, and redaction glyph + `Confidential client — {sector}` on anonymized entries.
- [ ] Amber CTA tile appears in the grid every 6 cards and never as the lone cell of a short final row; the only amber elements on the page are CTA tiles/buttons.
- [ ] Authority quick-jump pills filter client-side with mono counts; a matching authority filters correctly; filters never change the URL.
- [ ] Freshness strip lists the most-recently-updated entries above the grid.
- [ ] Zero-result filter shows the smart empty state with a nearest-populated-facet suggestion that works.
- [ ] Mobile: filters collapse to one `Filter` pill opening an accessible bottom drawer (dialog, Escape, backdrop, focus return, scroll lock); no wrapping button rows at 360px.
- [ ] Right-hand related rail appears on `lg` (sticky) and stacks after the grid on mobile; all rail links resolve to real pages.
- [ ] `FAQPage` schema text equals visible FAQ text word-for-word; `WebPage` + `BreadcrumbList` still valid.
- [ ] Faint blueprint watermark renders behind the hub with no layout shift or performance regression.
- [ ] New events (`case_study_hub_authority_jump`, `case_study_hub_cta`, `case_study_hub_empty_suggest`) registered in `reference details/analytics-tracking.md` and firing in GTM preview before final build.
- [ ] `npm run build` passes; no raw hex in JSX; all new motion respects `prefers-reduced-motion`; page weight stays within Part 0.3 budget (no photography added).

## 19.12 Owner decisions required before implementation
1. **Footer placement:** confirm `Case Studies` in the `Company & Contact` column after `Guides & Q&A` (there is no Blog row in the footer). Optional alternative: also add a `Blog` footer row above it so the order literally reads Blog → Case Studies.
2. **Arabic nav:** confirm deferral until the `/ar/case-studies` hub task (EN-only link now).
3. **Numeric fee field:** approve adding `feeAmountAED?: number` to the case-study data so the combined quoted value is exact and audit-traced (never parsed from the display string).
4. **Areas aggregate:** approve the normalised-locality rule for `Areas served` (dedupe `*, Dubai` into one area family) — or supply a curated area list the hub derives from.
5. **Title count:** confirm the hub metadata uses the live array length (`Case Studies | {count} Real ...`) so it never over-claims before all 48 are published.
6. **publish gate:** confirm the register lists every entry in the data array (current behaviour) vs. only `publishStatus: "live"`.
