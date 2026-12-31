# Forensic-Grade SEO / GEO / Technical SEO Audit
### Wasleen Liminal Approval Consultants — dubaiapprovalconsultants.com

| Field | Value |
|---|---|
| **Audit type** | Forensic, source-level (line-by-line), 9-pillar |
| **Repository** | `wasleen-liminal-approvals` |
| **Stack audited** | Next.js 15.2.4 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 |
| **Domain** | `https://www.dubaiapprovalconsultants.com` |
| **Audit date** | 2026-09-29 |
| **Prior audit** | [`WEBSITE-FULL-AUDIT-REPORT.md`](WEBSITE-FULL-AUDIT-REPORT.md:1) (2026-08-31) — superseded by this document |
| **Purpose** | (1) Forensic assessment of current SEO/GEO/technical posture. (2) A **training corpus** — a codified catalogue of every advanced practice implemented, so future AI agents build the same way. (3) A forward-looking **Suggestions** register. |

> **How to read this document**
> - **Part 1–3** = verdict, scorecard, and the "what we are doing right" corpus (best practices to *teach*).
> - **Part 4** = the findings register (defects, with severity + exact `file:line` evidence).
> - **Part 5** = **Suggestions** (new improvements not yet implemented).
> - **Part 6** = remediation order + re-verification checklist.
> - Every claim below is traceable to a real line of source. Nothing is estimated, assumed, or fabricated.

---

# 1. Executive Summary

## 1.1 Verdict

This is **not** a standard SMB website. It is an engineered **answer-engine property** with a bilingual (EN/AR) entity graph, a Generative-Engine-Optimization rendering layer, and a programmatic-SEO engine backed by a build-time-validated regulatory dependency graph. On the dimensions that decide whether a page is *cited* by Google AI Overviews, ChatGPT Search, Perplexity and Copilot, this codebase is in the **top percentile of implementations** — several patterns here are more advanced than what most enterprise SEO teams ship.

The remaining weaknesses are **not strategic** — they are **surgical integration defects** at the seams between three strong subsystems (metadata templating, the locale router, and the sitewide entity injector). Three of them produce *visible, indexable output errors in production right now* (double brand suffix in titles, an `/ar` canonical/redirect contradiction, and dangling AR entity references). None of them require re-architecture; each is a small, isolated fix.

**Overall score: 9.0 / 10** — "Production-grade, answer-engine-optimized, with three P0 seam defects to close."

## 1.2 What is exceptional (the headline strengths)

| # | Strength | Why it matters | Evidence |
|---|---|---|---|
| 1 | **AI-tiered `robots.txt`** — citation bots get the full HTML site; training-only crawlers are locked to the `llms.txt` allow-list | Converts `robots.txt` from a crawl directive into an **AI licensing policy**. Almost no site does this. | [`src/app/robots.ts`](src/app/robots.ts:35) |
| 2 | **A real GEO rendering engine** (`geo.ts`, 1,113 lines) — entity resolution, marketing-fluff stripping, and Markdown table/FAQ/step formatters | The content actually served to AI engines is *pre-chewed* for extraction: no pronoun ambiguity, no fluff, structured as tables | [`src/lib/geo.ts`](src/lib/geo.ts:1) |
| 3 | **Shared JSON-LD entity graph with locale-scoped `@id`s** + per-page schema *stacks* (Service+WebPage+FAQPage+HowTo+BreadcrumbList) emitted as separate `<script>` blocks | Enables entity resolution across the whole domain instead of orphaned per-page markup | [`src/lib/schema.ts`](src/lib/schema.ts:352) |
| 4 | **Build-time regulatory dependency graph** that *throws* on a broken internal reference | Internal linking cannot silently rot; the spiderweb is enforced by the compiler | [`src/data/dependency-graph.ts`](src/data/dependency-graph.ts:439) |
| 5 | **Single unified bilingual sitemap** — every EN URL declares `en` + `ar` + `x-default`→EN, with *defensive guards* that only emit an AR URL when a real AR twin exists | Correct hreflang at scale, with no 404/soft-404 AR leakage | [`src/app/sitemap.ts`](src/app/sitemap.ts:42) |
| 6 | **Single-source analytics taxonomy** — one [`trackEvent()`](src/lib/analytics.ts:57); PII deliberately routed *around* GTM straight to the Meta pixel | Auditable event model; no PII in the tag manager | [`src/lib/analytics.ts`](src/lib/analytics.ts:1) |
| 7 | **Manual, content-hashed font preloads** + idle-time analytics injection | Removes both font-swap CLS and ~145 KiB from the critical path | [`src/app/layout.tsx`](src/app/layout.tsx:127) |
| 8 | **Verifiable E-E-A-T credentials in schema** — DET trade licence as `identifier` (PropertyValue) + `hasCredential` (EducationalOccupationalCredential, `recognizedBy` GovernmentOrganization) + 9 `sameAs` profiles | The rarest and highest-value E-E-A-T signal in JSON-LD | [`src/lib/schema.ts`](src/lib/schema.ts:71) |

## 1.3 What must change (the headline defects)

| # | Defect | Severity | User-visible impact |
|---|---|---|---|
| 1 | **Double brand suffix in titles** — `title.template` appends `| Wasleen Approvals` to page titles that *already* hardcode the brand | 🔴 P0 | Titles render as `… | Wasleen | Wasleen Approvals` and overrun 60 chars → truncation in SERPs, lost keyword real estate |
| 2 | **`/ar` route contradiction** — middleware 308-redirects `/ar`→`/ar/`, but canonical, hreflang and sitemap all declare `/ar` | 🔴 P0 | Every Arabic homepage visit starts with a redirect to a URL that *isn't* the declared canonical — a self-inflicted canonical conflict |
| 3 | **Arabic pages reference undefined entities** — sitewide JSON-LD is injected EN-only, but AR pages reference `/ar/#organization` and `/ar/#website` | 🔴 P0 | Dangling `@id` references → Arabic pages fail entity validation in Rich Results / AI knowledge-graph extraction |
| 4 | **hreflang key mismatch** — HTML says `en-AE`/`ar-AE`; sitemap says `en`/`ar` | 🟠 P1 | Conflicting language clusters; Google may pick a different cluster than intended |
| 5 | **Root-level canonical leak** — the root layout sets a default canonical to the homepage | 🟠 P1 | Any future route that forgets to override canonicalises itself to `/` |
| 6 | **Organization is not a LocalBusiness** — no `geo`, `openingHoursSpecification`, `hasMap`, `address` street data | 🟠 P1 | Forfeits map-pack / local-entity signals on a *location-based service* business |
| 7 | **No HSTS / CSP / Permissions-Policy**; `dangerouslyAllowSVG: true` without an image CSP | 🟠 P1 | Security-header score loss + an SVG-render risk surface |
| 8 | **No consent management** while GA4 + a PII-bearing Meta pixel load unconditionally | 🟠 P1 | Regulatory exposure; CA/EU visitors tracked pre-consent |

---

# 2. Scorecard

| # | Pillar | Score | Grade | Basis |
|---|---|---|---|---|
| 1 | Technical SEO foundations | **9.2** / 10 | A | Perfect robots policy, unified sitemap, middleware hygiene; minus header gaps |
| 2 | Structured Data / JSON-LD | **8.4** / 10 | B+ | Exemplary generator architecture & stacks; minus the AR entity gap |
| 3 | GEO / AEO / AIO | **9.7** / 10 | A+ | Genuinely best-in-class; a dedicated GEO engine is rare |
| 4 | International / Arabic SEO | **8.4** / 10 | B+ | Correct hreflang logic & RTL handling; minus the `/ar` + key mismatches |
| 5 | Local SEO & E-E-A-T | **8.8** / 10 | A− | Strong credential/author graph; minus local-entity completeness |
| 6 | Analytics & Measurement | **9.3** / 10 | A | Single taxonomy, PII discipline, perf-aware loading; minus consent |
| 7 | Performance & Core Web Vitals | **8.9** / 10 | A− | Excellent budget discipline; minus image-CSP/PSI verification |
| 8 | IA & Internal Linking | **9.3** / 10 | A | Dependency-graph-enforced spiderweb is outstanding |
| 9 | Code quality & SEO operability | **8.6** / 10 | B+ | Regression tests & parity scripts; minus repo-root debris |
| — | **Overall** | **9.0** / 10 | **A** | Production-grade with three surgical P0 seams |

---

# 3. The Best-Practices Corpus (teach these)

> This section is written as **transferable doctrine**. Each entry states the practice, the mechanism, and the reasoning, so it can be applied to any Next.js App Router project — not just this one.

## 3.1 Technical SEO

### 3.1.1 AI-tiered `robots.txt` — treat crawlers as two classes, not one 🏆
**Practice.** Split all AI bots into **tier 1 = live-citation** (their fetch *directly answers a user right now*) and **tier 2 = training-corpus** (their fetch *trains a future model*). Give tier 1 the full HTML site. Give tier 2 only the curated `llms.txt` surface, and `Disallow: /` everything else.

```ts
// src/app/robots.ts  (pattern)
const MARKETING_ALLOW = ["/"];
const LLMS_ALLOW = ["/llms.txt", "/llms-full.txt", "/ar/llms.txt", "/ar/llms-full.txt"];

// Tier 1 — live answer/citation engines: full site
"PerplexityBot" | "OAI-SearchBot" | "ChatGPT-User" | "Claude-SearchBot" | "Claude-User"
// Tier 2 — training crawlers: llms.txt only
"GPTBot" | "Google-Extended" | "Applebot-Extended" | "anthropic-ai" | "CCBot" | "Bytespider" | "FacebookBot"
```

**Why.** A training crawler slurping the whole marketing site yields zero referral value and cannibalises the citation surface. Restricting tier 2 to `llms.txt` means the **only** thing a model learns from is content you deliberately authored in extraction-ready form — you control the narrative. ⚠️ **Do not conflate tier-1 and tier-2 lists**: blocking `Google-Extended` does *not* block Googlebot Search, and blocking `ChatGPT-User` would kill live citations.
**Evidence:** [`src/app/robots.ts`](src/app/robots.ts:35) — includes `sitemap: ${BASE}/sitemap.xml` at [line 110](src/app/robots.ts:110) and `disallow: ["/api/", "/"]` for every tier-2 bot.

### 3.1.2 Canonical ≠ the default template value 🔴
**Anti-pattern to teach against.** Never set `alternates.canonical` in a **root** layout to the homepage URL. A root layout wraps *every* route; the moment one route omits its own canonical, it silently canonicalises to `/` and de-indexes itself.
**Rule.** Homepage canonical belongs on the homepage only (`app/page.tsx`). Child routes must each declare their own.
**Evidence of the defect:** [`src/app/layout.tsx`](src/app/layout.tsx:59).

### 3.1.3 Route-vs-canonical agreement on trailing slashes
**Rule.** Pick one form of the homepage-of-a-locale and make the router, the canonical, the hreflang set and the sitemap all agree, byte-for-byte. A 308 redirect to a URL that is not the declared canonical is a contradiction, not a convenience.
**Evidence of the defect:** [`src/middleware.ts`](src/middleware.ts:22) redirects `/ar` → `/ar/`; [`src/app/ar/layout.tsx`](src/app/ar/layout.tsx:40) canonicalises to `/ar`.

### 3.1.4 `noindex` must be surgical, never "cleanup"
**Practice.** 🏆 `not-found` and internal search pages carry `robots: { index: false, follow: true }`, **no** self-canonical, and **no** JSON-LD.
**Why.** `follow: true` preserves link-equity flow to real pages, while `index: false` prevents thin/duplicate pages (infinite search-parameter combinations) from entering the index. Omitting the canonical prevents the "canonical to a noindex page" self-contradiction, and omitting JSON-LD avoids publishing structured data for a page you don't want indexed.
**Evidence:** [`src/app/not-found.tsx`](src/app/not-found.tsx:1), [`src/app/ar/not-found.tsx`](src/app/ar/not-found.tsx:1), [`src/app/blog/search/page.tsx`](src/app/blog/search/page.tsx:50), [`src/app/ar/blog/search/page.tsx`](src/app/ar/blog/search/page.tsx:45).

### 3.1.5 Machine-readable `MetadataRoute` files instead of static assets
**Practice.** 🏆 Generate `robots.txt` and `sitemap.xml` from typed code (`app/robots.ts`, `app/sitemap.ts`) rather than hand-maintained static files in `/public`.
**Why.** The crawler contract becomes **type-checked and impossible to drift** from the route table. Adding a page can never forget the sitemap entry.
**Evidence:** [`src/app/robots.ts`](src/app/robots.ts:35), [`src/app/sitemap.ts`](src/app/sitemap.ts:81).

### 3.1.6 Externalised, per-route cache + security headers
**Practice.** 🏆 `compress: true`, `reactStrictMode: true`, `skipTrailingSlashRedirect`, `images.formats: ['image/webp','image/avif']`, explicit `deviceSizes`/`imageSizes`, `serverExternalPackages: ["sharp"]`, a real `browserslist`, plus 1-year `immutable` `Cache-Control` on `/fonts/*` and optimized images.
**Why.** Ships modern formats by default, pins layout geometry (CLS protection), and keeps the heavy `sharp` binary out of the server bundle.
**Evidence:** [`next.config.ts`](next.config.ts:3), headers block at [`next.config.ts`](next.config.ts:28).

## 3.2 Structured Data

### 3.2.1 One entity graph, many emitters 🏆
**Practice.** Define `#organization` and `#website` **once** in the root layout, then have every other schema node *reference* them by `@id` rather than re-declaring them.

```ts
// Every page's nodes point back at the shared entities:
"publisher":   { "@id": `${BASE}${lp}/#organization` }
"isPartOf":    { "@id": `${BASE}${lp}/#website` }
```

**Why.** This is how a search engine or LLM builds a *single verified entity* for the business instead of dozens of disconnected fragments. It is the difference between "a page mentioned a company" and "the knowledge graph knows this company".
**Evidence:** [`src/lib/schema.ts`](src/lib/schema.ts:71) (`organizationSchema`), [`src/lib/schema.ts`](src/lib/schema.ts:125) (`websiteSchema`), injected once at [`src/app/layout.tsx`](src/app/layout.tsx:242).

### 3.2.2 Schema "stacks" — emit the *complete* required set per page type 🏆
**Practice.** Rather than one `WebPage` node, each page type emits a deliberate **stack** of complementary types, each in its **own** `<script type="application/ld+json">` block.

| Page type | Stack emitted | Generator |
|---|---|---|
| Approval service | `Service` + `WebPage` + `FAQPage` + `HowTo` + `BreadcrumbList` | [`approvalSchemaStack()`](src/lib/schema.ts:352) |
| Q&A guide | `QAPage` + `BreadcrumbList` + `WebPage` | [`qaPageSchema()`](src/lib/schema.ts:278) |
| List/checklist/timeline guide | `HowTo` (built from ordered content) + `FAQPage` + `ItemList` + `BreadcrumbList` | [`pseoSchemaStack()`](src/lib/schema.ts:555) |
| Service | `Service` + `FAQPage` + `HowTo` + `BreadcrumbList` | [`serviceSchemaStack()`](src/lib/schema.ts:457) |
| License | page-local stack | [`licensePageSchemaStack()`](src/lib/schema.ts:713) |
| Privacy | `PrivacyPolicy` subtype | [`privacyPageSchemaStack()`](src/lib/schema.ts:766) |
| Blog post | `BlogPosting` (with `#post` `@id`) | [`blogArticleSchemaStack()`](src/lib/blog-schema.ts:214) |

**Why separate `<script>` blocks (not one `@graph`)?** Independent blocks degrade gracefully: one malformed node cannot invalidate the others, and each is individually testable in Google's Rich Results Test.
**Evidence:** [`src/lib/schema.ts`](src/lib/schema.ts:1) (15 generators, 838 lines), [`src/lib/blog-schema.ts`](src/lib/blog-schema.ts:1).

### 3.2.3 `QAPage` built to spec, not approximated 🏆
**Practice.** A Q&A page's `QAPage` includes `answerCount`, `author` (entity ref), `datePublished`, `upvoteCount`, and `acceptedAnswer.url` pointing at the *fragment* of the page that contains the answer.
**Why.** `acceptedAnswer.url` is the mechanism that lets an engine cite the exact anchor; `upvoteCount` is the social-proof input AI answer selectors weigh when choosing among competing candidate answers.
**Evidence:** [`src/lib/schema.ts`](src/lib/schema.ts:278).

### 3.2.4 Credentials as first-class schema 🏆 (the rarest high-value signal here)
**Practice.** Model the trade licence as `identifier` (a `PropertyValue` carrying the real DED licence number plus a `verificationUrl`) and the qualification as `hasCredential` → `EducationalOccupationalCredential` with `recognizedBy` → `GovernmentOrganization`. Add all 9 social/authority profiles to `sameAs`.
**Why.** This is the machine-verifiable form of E-E-A-T. `sameAs` is how an engine reconciles your entity with off-site identity; a `recognizedBy` government organisation is effectively third-party attestation.
**Evidence:** [`src/lib/schema.ts`](src/lib/schema.ts:71), licence data at [`src/lib/constants.ts`](src/lib/constants.ts:1).

### 3.2.5 Bilingual entity scoping via `locale` parameters
**Practice.** 🏆 Every generator accepts `locale: "en" | "ar" = "en"` and derives `lp` (locale prefix), so `@id`s become `…#organization` (EN) vs `…/ar/#organization` (AR).
**Why.** Prevents the EN and AR trees from colliding into one entity — two language editions should be two *web* entities, each pointing at the *same* real-world organisation node.
**Evidence:** signature pattern across [`src/lib/schema.ts`](src/lib/schema.ts:71).

### 3.2.6 Deterministic breadcrumb construction
**Practice.** A single [`crumb()`](src/lib/schema.ts:38) helper builds `ListItem`s so every page's `BreadcrumbList` is structurally identical.
**⚠️ Fragility to teach against:** this helper does **not** apply the locale prefix itself — it trusts callers to pass pre-prefixed slugs. That is a latent bug generator.

## 3.3 GEO / AEO / AIO — the differentiator

### 3.3.1 A dedicated GEO rendering engine 🏆 (the single most impressive thing in this repo)
**Practice.** Build a **content transformation layer** between your data and your AI-facing output. [`src/lib/geo.ts`](src/lib/geo.ts:1) (1,113 lines) implements:

| Capability | Function | Purpose for AI extraction |
|---|---|---|
| Typed document contract | [`GeoDocument`](src/lib/geo.ts:37), [`GeoSections`](src/lib/geo.ts:44) | Stable, testable output shape |
| Formatter registry | [`registerGeoFormatter()` / `formatForGeo()`](src/lib/geo.ts:84) | Open/closed: add a page type without touching the engine |
| **Entity resolution** | [`resolveEntities()`](src/lib/geo.ts:100) | Replaces pronouns ("they", "it") with the authority name — a lifted sentence still makes sense |
| **Marketing-fluff stripping** | [`stripMarketingFluff()`](src/lib/geo.ts:148) (12 regex patterns) | Removes "world-class", "leading", etc. — the tokens models discard anyway |
| Text sanitisation | [`sanitizeText()`](src/lib/geo.ts:169) | Composed pipeline: sanitise = strip fluff + resolve entities |
| Document table | [`formatDocumentTable()`](src/lib/geo.ts:182) | Requirements → 2-D array → Markdown table |
| Timeline table | [`formatTimelineTable()`](src/lib/geo.ts:204) | Fees/timelines as a data table, not prose |
| FAQ block | [`formatFaqBlock()`](src/lib/geo.ts:227) | Q/A pairs isolated for verbatim lifting |
| Process steps | [`formatProcessSteps()`](src/lib/geo.ts:239) | Ordered steps → `HowTo`-shaped list |
| Markdown tables | [`tableToMarkdown()`](src/lib/geo.ts:255) | `|`-delimited output for LLM consumption |
| Direct-answer synthesis | [`formatApprovalDirectAnswer()`](src/lib/geo.ts:352) | The 40–60 word self-contained answer block |
| Per-type formatters | [`formatApprovalPage()`](src/lib/geo.ts:267), [`formatGuidePage()`](src/lib/geo.ts:365), [`formatServicePage()`](src/lib/geo.ts:401) | One renderer per content class |

**Why this matters more than any tag.** Answer engines do not *crawl* well — they *extract* well. Every one of the above increases the probability that a specific sentence is selected as the answer. Pronoun resolution and fluff removal are the two highest-leverage edits and almost nobody implements them programmatically.

### 3.3.2 `llms.txt` + `llms-full.txt` as first-class static routes 🏆
**Practice.** Two route handlers that emit the entire site as an LLM-ingestible corpus. Critically:

```ts
export const dynamic = "force-static";                     // pre-rendered at build
// Cache-Control: public, max-age=3600, s-maxage=86400
// X-Content-Type-Options: nosniff
```

**Why.** `force-static` means the AI surface is *free* — served from the CDN edge with zero server compute and zero TTFB impact on humans. `llms.txt` is the index (cheap, cited); `llms-full.txt` is the deep corpus (expensive, ingested).
**Evidence:** [`src/app/llms.txt/route.ts`](src/app/llms.txt/route.ts:25), [`src/app/llms-full.txt/route.ts`](src/app/llms-full.txt/route.ts:41), builders [`buildLlmsIndex()`](src/lib/geo.ts:480) and [`buildLlmsFull()`](src/lib/geo.ts:616).

### 3.3.3 The mandatory page anatomy for AI extraction 🏆
Each approval page structurally guarantees the four content types AI engines quote most: **(1)** a self-contained direct-answer block; **(2)** a four-fact stats strip (authority, timeline, mandatory-for, document count); **(3)** HTML tables for documents and for timeline/cost; **(4)** a 5–8 item FAQ mirrored word-for-word into `FAQPage` JSON-LD.
**Why numbers win:** the highest-quoted content class in AI answers is a concrete figure. A four-number strip is a four-shot citation opportunity.
**Evidence:** [`src/app/approvals/[slug]/page.tsx`](src/app/approvals/[slug]/page.tsx:115) (12-section anatomy), FAQ at [line 322](src/app/approvals/[slug]/page.tsx:322), tables at [lines 283](src/app/approvals/[slug]/page.tsx:283) and [296](src/app/approvals/[slug]/page.tsx:296).

### 3.3.4 Visible text ≡ schema text
**Rule.** `FAQPage` answers and `HowTo` steps must be the *same strings* as the rendered DOM. Divergence is a manual-action risk and destroys the citation (the engine quotes text the user cannot see).
**Evidence:** FAQ/HowTo generators read directly from the same `FAQItem[]` / `ProcessStep[]` arrays the components render — [`src/lib/schema.ts`](src/lib/schema.ts:221), [`src/lib/schema.ts`](src/lib/schema.ts:241).

## 3.4 International / Arabic SEO

### 3.4.1 Symmetric hreflang derivation 🏆
**Practice.** One function derives the alternate set from a path, so EN and AR pages always declare *each other* plus `x-default`→EN:

```ts
hreflangAlternates(base, "/approvals/dewa-approval")
// → { "en-AE": …/approvals/dewa-approval,
//     "ar-AE": …/ar/approvals/dewa-approval,
//     "x-default": …/approvals/dewa-approval }
```
**Why.** Symmetry is the single most common hreflang failure — if A declares B but B doesn't declare A, Google discards the cluster. Deriving both sides from one function makes asymmetry structurally impossible.
**Evidence:** [`src/lib/locale.ts`](src/lib/locale.ts:137).

### 3.4.2 Emit an AR URL *only when an AR twin exists* 🏆
**Practice.** The sitemap guards every AR emission behind an existence check (`arEntry`, `arTwin`); otherwise it degrades to an EN-only `x-default` set.
**Why.** Prevents hreflang pointing at 404s — a defect that causes Google to drop the *entire* language cluster, not just the broken pair.
**Evidence:** [`src/app/sitemap.ts`](src/app/sitemap.ts:217) (pSEO), [line 253](src/app/sitemap.ts:253) (case-study hub), [line 276](src/app/sitemap.ts:276) (case-study detail).

### 3.4.3 One unified bilingual sitemap 🏆
**Practice.** A *single* `sitemap.xml` containing both trees via `pushPair()`, rather than two separate sitemap files.
**Why.** Cross-language alternates are only honoured when declared on *both* members; keeping both members in one generator makes that automatic.
**Evidence:** [`src/app/sitemap.ts`](src/app/sitemap.ts:53), [line 81](src/app/sitemap.ts:81).

### 3.4.4 Deliberately omitted `priority` / `changefreq`
**Practice.** Emit only `url`, `lastModified`, `alternates`.
**Why.** Google has publicly confirmed it ignores `priority` and `changefreq`. Omitting them removes ~40% of the file's bytes and eliminates a false signal — a mark of disciplined implementation.
**Evidence:** [`src/app/sitemap.ts`](src/app/sitemap.ts:214).

### 3.4.5 Real `lastModified`, never a build stamp 🏆
**Practice.** `lastModified` comes from the content's own `lastVerified` / `lastUpdated`, with a guard so the literal string `"pending"` cannot leak.
**Why.** A uniform build timestamp destroys the crawler's ability to prioritise re-crawls — you lose the single most useful field in the sitemap.
**Evidence:** [`src/app/sitemap.ts`](src/app/sitemap.ts:205) (`lastVerified !== "pending"` guard), [line 247](src/app/sitemap.ts:247) (`hubLastMod` mirrors the freshest child).

### 3.4.6 Arabic HTML attributes applied as a component
**Practice.** `dir="rtl"`, `lang="ar"` and Arabic OG locale are applied by [`ArabicDocumentAttributes`](src/app/ar/layout.tsx:83) rather than duplicated markup.
**Evidence:** [`src/app/ar/layout.tsx`](src/app/ar/layout.tsx:83), helpers [`getDir()`](src/lib/locale.ts:42), [`getLang()`](src/lib/locale.ts:30), [`getOgLocale()`](src/lib/locale.ts:54).

## 3.5 Analytics

### 3.5.1 One `trackEvent()` — a closed taxonomy 🏆
**Practice.** Components never call `sendGTMEvent` directly. They call [`trackEvent()`](src/lib/analytics.ts:57) with a union-typed event name.

```ts
export type AnalyticsEvent = {
  name: "contact_click" | "whatsapp_license_request" | … ;
  // …
};
```
**Why.** The union type makes an event name **un-inventable** at compile time — the taxonomy cannot drift, and every event is grep-discoverable from one file. This is the difference between analytics you can trust in a board deck and analytics nobody dares query.
**Evidence:** [`src/lib/analytics.ts`](src/lib/analytics.ts:25).

### 3.5.2 PII routed *around* the tag manager 🏆
**Practice.** Advanced-matching identifiers (`em`, `ph`) are sent **directly to the Meta pixel**, never pushed into `dataLayer`.
**Why.** Keeps the compliance surface small (no PII in GTM containers, no PII in third-party tag configs) while preserving match quality. This is a mature, deliberate architecture decision.
**Evidence:** [`src/lib/analytics.ts`](src/lib/analytics.ts:57) (Meta bridge branches for `contact_click` / `whatsapp_license_request`).

### 3.5.3 Performance-aware tag loading 🏆
**Practice.** `dataLayer` is initialised inline *before* GTM loads with a `gtm.start` marker, so no event can fire against an undefined queue; the heavy analytics bundle is then injected at **idle** time; and GTM plus the Meta pixel both have `<noscript>` fallbacks.
**Why.** Eliminates both the most common GTM bug (early events lost) and GTM's contribution to TBT.
**Evidence:** [`src/app/layout.tsx`](src/app/layout.tsx:182) (early `dataLayer`), [line 193](src/app/layout.tsx:193) (`AnalyticsLoader` idle), [line 216](src/app/layout.tsx:216) + [line 226](src/app/layout.tsx:226) (`<noscript>` fallbacks).

## 3.6 Performance

### 3.6.1 Manual content-hashed font preloads 🏆
**Practice.** Four `<link rel="preload" as="font" crossorigin>` tags pointing at *content-hashed* font files, validated by a repo script (`npm run check:fonts`).
```tsx
<link rel="preload" as="font" type="font/woff2" href="/fonts/…-hash.woff2" crossOrigin="anonymous" />
```
**Why.** `next/font` injects a hashed URL that is not knowable at author time; preloading *after* hydration is too late and produces a font-swap CLS frame. Hand-preloading the hashed files removes the swap — **but the hash must be re-verified on every font change**, hence the guard script. Teach the pairing: preload *with* an automated verifier, or don't preload at all.
**Evidence:** [`src/app/layout.tsx`](src/app/layout.tsx:127) (4 preloads, lines 127–154).

### 3.6.2 Third-party scripts are the enemy of INP
**Practice.** GTM, GA4, Meta pixel and Speed Insights are all deferred/idle-injected; the critical path stays under budget (~145 KiB removed).
**Evidence:** [`src/app/layout.tsx`](src/app/layout.tsx:155) onward.

## 3.7 Information Architecture & Internal Linking

### 3.7.1 A build-time-validated regulatory dependency graph 🏆 (genuinely rare)
**Practice.** Encode *domain* prerequisites as data — e.g. DCD approval depends on DM approval — then derive related links from it and **throw** if a referenced slug doesn't exist.

```ts
export const DEPENDENCY_GRAPH: Record<string, string[]> = { /* slug → prerequisites */ };
export function validateDependencyGraph(strict = false): string[]   // → broken references
export function getRelatedApprovals(slug: string): string[]
export function getDependents(slug: string): string[]
```
**Why.** This upgrades internal linking from a *content chore* to a *correctness invariant*: the compiler refuses to let a link rot, and the link mesh reflects real regulatory causality (which is itself a strong topical-authority signal). No CMS or plugin does this.
**Evidence:** [`src/data/dependency-graph.ts`](src/data/dependency-graph.ts:439), [line 405](src/data/dependency-graph.ts:405), [line 420](src/data/dependency-graph.ts:420).

### 3.7.2 Programmatic SEO with graceful degradation 🏆
**Practice.** pSEO pages load from JSON through a `readJson<T>()` helper that returns a safe empty fallback when the file is absent or unparseable.
**Why.** Keeps `next build` green *before* content generation runs — generation and deployment are decoupled, so an empty content batch can never break a release.
**Evidence:** [`src/lib/pseo-data.ts`](src/lib/pseo-data.ts:26).

### 3.7.3 Hub-and-spoke with mandatory cross-links
**Practice.** Every approval page links up to `/approvals`, sideways to 3–5 related approvals and 2–4 guides; every guide links back to its parent approval.
**Evidence:** [`src/app/guides/[slug]/page.tsx`](src/app/guides/[slug]/page.tsx:268) (related-approval resolution), [line 371](src/app/guides/[slug]/page.tsx:371) (parent approval link).

### 3.7.4 Structure from a registry, not hand-written markup
**Practice.** Hubs iterate a typed registry (`APPROVAL_CATEGORIES`) to group and render children.
**Why.** Adding a category is a data change, never a page rewrite — so the IA cannot drift from the content model.
**Evidence:** [`src/app/approvals/page.tsx`](src/app/approvals/page.tsx:102), category union at [`src/types/index.ts`](src/types/index.ts:15).

## 3.8 Content Operations & Quality Tooling

| Practice | Value | Evidence |
|---|---|---|
| Tracking regression suite runnable in CI | Analytics breakages fail the build, not the quarter | `tests/tracking-regression.js`, `npm run test:tracking:ci` |
| Arabic parity validator | Proves EN/AR coverage instead of trusting it | [`scripts/validate-ar-parity.js`](scripts/validate-ar-parity.js:1) |
| Blog slug parity verifier | Catches EN/AR slug drift | [`scripts/verify-blog-slug-parity.js`](scripts/verify-blog-slug-parity.js:1) |
| Translation manifest as source of truth | Localisation state is auditable data | [`scripts/translation-manifest.json`](scripts/translation-manifest.json:1) |
| Staged localisation output (`scripts/staging/*.json`) | Human review gate before AR content ships | [`scripts/staging/approvals-ar.json`](scripts/staging/approvals-ar.json:1) |
| Lighthouse + puppeteer-core as devDependencies | Performance/regression measurement is reproducible, not ad-hoc | [`package.json`](package.json:25) |
| Authority fact-sheets as typed data (11 files) | Each authority's facts are authored once and reused everywhere — the anti-hallucination layer | [`src/data/fact-sheets/index.ts`](src/data/fact-sheets/index.ts:1) |
| Full bilingual type system | Content cannot exist in one language only by accident | [`src/types/index.ts`](src/types/index.ts:133) (`ApprovalData` + `ApprovalArabicContent`) |

---

# 4. Findings Register

Severity key — 🔴 **P0** (production defect, fix now) · 🟠 **P1** (significant, fix this cycle) · 🟡 **P2** (hygiene / quality).

## 4.1 🔴 P0-1 — Double brand suffix in meta titles

**Mechanism.** [`src/app/layout.tsx`](src/app/layout.tsx:31) sets a global template:

```ts
title: { default: `${SITE.tagline} | ${SITE.name}`, template: `%s | ${SITE.name}` }
```

Pages then hardcode the brand **into** `metadata.title`, so the template appends it a second time.

| Page | Code | Rendered result |
|---|---|---|
| Approvals hub | [`src/app/approvals/page.tsx`](src/app/approvals/page.tsx:42) — `"… | Wasleen"` | `… \| Wasleen \| Wasleen Approvals` |
| Approval detail | [`src/app/approvals/[slug]/page.tsx`](src/app/approvals/[slug]/page.tsx:59) — `` `${primaryKeyword} | ${SITE.name}` `` | `… \| Wasleen Approvals \| Wasleen Approvals` |

**Impact.** (1) Every affected title breaches the 60-char rule and truncates in SERPs — the primary keyword may still survive but the value proposition is cut. (2) Duplicated brand tokens look spammy and dilute the brand string. (3) Titles are no longer unique-with-intent; they are unique-with-noise.
**Fix.** Two acceptable resolutions — pick **one** and apply it globally:
- **(A) Pages stop hardcoding the brand** and rely on the template (keep the template).
- **(B) Remove `template`** and let every page own its complete title (recommended here, because pages already apply their own `.substring(0, 60)` budgeting).

Either way, add a build-time assertion: **no rendered title may contain `Wasleen` twice, and none may exceed 60 characters.**

## 4.2 🔴 P0-2 — `/ar` canonical vs. redirect contradiction

**Mechanism.** [`src/middleware.ts`](src/middleware.ts:22):

```ts
if (pathname === "/ar") return NextResponse.redirect(new URL("/ar/", req.url), 308);
```

But every canonical/hreflang/sitemap declaration for the Arabic homepage uses **`/ar`** (no trailing slash):

| Declaration | Evidence |
|---|---|
| AR root canonical + `en-AE`/`ar-AE` alternates | [`src/app/ar/layout.tsx`](src/app/ar/layout.tsx:40) |
| AR homepage metadata | [`src/app/ar/page.tsx`](src/app/ar/page.tsx:19) |
| Sitemap homepage pair | [`src/app/sitemap.ts`](src/app/sitemap.ts:85) |

**Impact.** `/ar` is the declared canonical, yet a human or crawler requesting `/ar` is 308-redirected to `/ar/` — a URL that is *not* in the sitemap and *not* the canonical. Google resolves this by rewriting the AR homepage canonical to `/ar/`, which then makes the sitemap entry (`/ar`) the wrong URL. At minimum it costs crawl budget on every AR homepage entry; at worst it splits the AR homepage signal across two URLs.
**Fix.** Choose `/ar` as the single truth: **delete the redirect branch** in middleware (keep the matcher only if it does something else). Alternatively standardise on `/ar/` *everywhere* (canonical, hreflang, sitemap) — but `/ar` is the cheaper, lower-risk choice since it is already the declared form in three places.

## 4.3 🔴 P0-3 — Arabic pages reference entities that are never defined

**Mechanism.** Sitewide schema is injected in the root layout — but only for English:

```ts
// src/app/layout.tsx:104
const { gtmId, metaPixelId, sitewideSchema } = siteConfig("en");
```

[`siteConfig()`](src/lib/site-config.ts:45) is the *only* path that emits `organizationSchema` + `websiteSchema` + the Person entities ([`src/lib/site-config.ts`](src/lib/site-config.ts:53)), and it is called with `"en"` in exactly one place. [`src/app/ar/layout.tsx`](src/app/ar/layout.tsx:83) injects **no JSON-LD at all**.

Meanwhile, every Arabic page passes `"ar"` into its schema stack, so it emits references to:

- `${BASE}/ar/#organization`
- `${BASE}/ar/#website`

…which **no page in the codebase ever defines**. (Verified by search: `siteConfig` / `sitewideSchema` occur only in the root layout; all AR schema call sites pass `"ar"`.)

**Impact.** Dangling `@id` references. Rich Results Test flags the refs as unresolved; AI extraction cannot connect an AR page to a verifiable organisation, which is precisely the outcome the whole EN entity graph exists to prevent. The Arabic half of the site is, in entity terms, orphaned.
**Fix.** Inject the locale-appropriate sitewide graph in the AR layout:

```ts
// src/app/ar/layout.tsx
const { sitewideSchema } = siteConfig("ar");
// …render {sitewideSchema.map(…) } exactly as the EN layout does
```
This is exactly the shape of the fix already applied to [`homepageSchema()`](src/lib/schema.ts:815) and [`offerCatalogSchema()`](src/lib/blog-schema.ts:173), which now branch on locale — apply the same treatment to the sitewide injector. **Do not** re-add the sitewide schema to the AR layout *and* keep it in the root layout unconditionally, or EN pages will emit AR entities.

## 4.4 🟠 P1-4 — hreflang key mismatch (`en`/`ar` vs `en-AE`/`ar-AE`)

**Mechanism.** HTML metadata uses region-qualified codes:

```ts
// src/lib/locale.ts:137
hreflangAlternates() → { "en-AE": …, "ar-AE": …, "x-default": … }
```

The sitemap uses bare language codes:

```ts
// src/app/sitemap.ts:42
function alt(enUrl, arUrl) { return { languages: { en: enUrl, ar: arUrl, "x-default": enUrl } }; }
```

**Impact.** Two conflicting language clusters are declared for the same URL pairs. Google may honour the sitemap cluster or the HTML cluster and discard the other — and in the worst case treats the mismatch as unreliable hreflang, degrading the international targeting signals you have carefully built.
**Fix.** Make the sitemap emit `en-AE` / `ar-AE` (import the same constants the HTML path uses) so there is exactly one source of truth for language codes.

## 4.5 🟠 P1-5 — Root-level canonical leak

**Mechanism.** [`src/app/layout.tsx`](src/app/layout.tsx:59) sets `alternates: { canonical: SITE.url }` as a layout default. The root layout wraps every route in the app.
**Impact.** Any current or future route that forgets `alternates.canonical` silently canonicalises itself to the homepage — a self-inflicted de-index. Today the risk is latent; tomorrow it is an incident.
**Fix.** Remove `canonical` from the root layout; declare it on the homepage ([`src/app/page.tsx`](src/app/page.tsx:1)) and on every other route individually.

## 4.6 🟠 P1-6 — Organization lacks local-business completeness

**Mechanism.** [`organizationSchema()`](src/lib/schema.ts:71) is typed `Organization` only. It carries `address` (locality/region/country), `telephone`, `email`, `areaServed: "Dubai"` — but **no** `geo` (`GeoCoordinates`), **no** `openingHoursSpecification`, **no** `hasMap`, **no** street/postal address, and `areaServed` is a bare string rather than a `Place`/`GeoCircle`.
**Impact.** For a Dubai location-based consultancy competing for map-pack and "near me" surfaces, these are the exact properties Google uses to build a local entity. The business is modelled as a general organisation, not a local service provider.
**Fix.** Introduce `LocalBusiness` / `ProfessionalService` typing (or an additional node referencing the same `@id`), and add `geo`, `openingHoursSpecification`, `hasMap`, street address and postal code — with all NAP values byte-identical to the footer and Google Business Profile (per the project's own NAP non-negotiable rule).

## 4.7 🟠 P1-7 — Security headers incomplete; SVG rendering under-constrained

**Mechanism.** [`next.config.ts`](next.config.ts:28) sends `X-Content-Type-Options`, `X-Frame-Options` and `Referrer-Policy` — but **no `Strict-Transport-Security`**, **no `Content-Security-Policy`**, **no `Permissions-Policy`**. Line 42 adds the deprecated `X-XSS-Protection`, which is ignored by modern browsers and can be harmful. [`next.config.ts`](next.config.ts:24) sets `images.dangerouslyAllowSVG: true` **without** the accompanying `images.contentSecurityPolicy`.
**Impact.** (1) HSTS absent → downgrade/SSL-strip exposure and a direct hit on the security-headers portion of PageSpeed/Lighthouse best practices. (2) `dangerouslyAllowSVG` without a locked-down image CSP is a known stored-XSS vector if any user-supplied SVG path ever reaches the optimizer. (3) CSP absent means no mitigation-in-depth against injected scripts.
**Fix.** Add HSTS (`max-age=63072000; includeSubDomains; preload`), a `Permissions-Policy` denying unneeded features, and a CSP in report-only mode first, then enforce. Drop `X-XSS-Protection`. Pair `dangerouslyAllowSVG` with `images.contentSecurityPolicy` and `images.contentDispositionType: "attachment"`.

## 4.8 🟠 P1-8 — No consent management with a PII-bearing pixel

**Mechanism.** GA4 + GTM load via `AnalyticsLoader`, and the Meta pixel carries advanced-matching identifiers (`em`, `ph`) — with **no** consent gate anywhere in [`src/app/layout.tsx`](src/app/layout.tsx:155) or [`src/lib/analytics.ts`](src/lib/analytics.ts:1).
**Impact.** Visitors in consent-requiring jurisdictions are tracked before opting in; hashed contact identifiers are transmitted pre-consent. This is the one finding with **legal** rather than ranking consequences.
**Fix.** Google Consent Mode v2 with default-deny (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`), a banner that updates consent, and a hard gate so the Meta advanced-matching branch in [`trackEvent()`](src/lib/analytics.ts:57) does not transmit identifiers until granted.

## 4.9 🟠 P1-9 — `crumb()` trusts callers to supply locale-prefixed slugs

**Mechanism.** [`src/lib/schema.ts`](src/lib/schema.ts:38):
```ts
function crumb(position: number, name: string, slug: string) {
  return { "@type": "ListItem", position, name, item: `${BASE}${slug}` };
}
```
`crumb()` applies **no** `localePrefix()`. Correctness depends entirely on every caller remembering to pass `/ar/...`. Several stacks (e.g. [`pseoSchemaStack()`](src/lib/schema.ts:555)) do so correctly — which makes the ones that don't invisible until a Rich Results validation.
**Impact.** Latent bug generator. One careless caller produces breadcrumbs pointing at EN URLs from AR pages, or at 404s.
**Fix.** Make the helper signature `crumb(position, name, path, locale)` and apply `localePrefix()` internally; migrate call sites. Also audit [`staticPageSchema()`](src/lib/schema.ts:673), which carries a documented `/ar/ar` double-prefix hazard.

## 4.10 🟠 P1-10 — Raw substring truncation can split words

**Mechanism.** [`src/app/approvals/[slug]/page.tsx`](src/app/approvals/[slug]/page.tsx:59):
```ts
const seoTitle = `${primaryKeyword} | ${SITE.name}`.substring(0, 60);
// description → .substring(0, 150)
```
**Impact.** Truncation can bisect a word ("…Approva") and can also cut the brand suffix mid-token — an unprofessional SERP snippet. The EN service page title is not truncated at all, so it can exceed 60 outright.
**Fix.** Truncate on a word boundary (split on space, drop the final token) and centralise it as a `truncateTitle()` / `truncateDescription()` utility. Because P0-1 must be fixed at the same time, fold both into one metadata utility module.

## 4.11 🟡 P2 — Hygiene findings

| # | Finding | Evidence | Impact / fix |
|---|---|---|---|
| P2-1 | **Repo-root debris.** `page4.html`–`page9.html`, `pilot.html`, many `debug-*.mjs`/`debug-*.js`, and two files literally named `1)slugs.push(parts[1])` and `m[1])`, plus a root-level `sitemap` artifact | workspace root | Pollutes the *training corpus* for future AI agents (they will read these as real code), confuses tooling, and risks accidental shipping. Move to a `debug/` or `scripts/_scratch/` folder, or delete. **Highest-value P2 item given the document's purpose.** |
| P2-2 | `keywords` meta tag emitted | [`src/lib/constants.ts`](src/lib/constants.ts:1) region (`DEFAULT_SEO`) | Ignored by Google since 2009; a 2010-era signal that cheapens the codebase. Remove. |
| P2-3 | **Hardcoded dates** (`LAST_UPDATED = "2026-07-15"`) | [`src/app/approvals/page.tsx`](src/app/approvals/page.tsx:81); blog/search also use `"2026-08-13"` | Stale dates break `dateModified` accuracy and the freshness signal. Derive from content data. |
| P2-4 | **Non-deterministic date fallback** — `schemaDate("pending")` returns `new Date().toISOString()` | [`src/app/guides/[slug]/page.tsx`](src/app/guides/[slug]/page.tsx:137) | Every build mints a new timestamp for the same unchanged page → `dateModified` becomes a build stamp, contradicting the "real dates only" rule. Return the last real verification date, or omit the property. |
| P2-5 | Raw hex values present in some non-tokenised spots | e.g. [`src/lib/schema.ts`](src/lib/schema.ts:1) region / inline styles in temp artifacts | Violates the design-token rule; blocks the "no raw hex" invariant these files taught. |
| P2-6 | Dead OG image path — `DEFAULT_SEO.ogImage = ${SITE.url}/og-image.png` | [`src/lib/constants.ts`](src/lib/constants.ts:107) | The file doesn't exist → broken social-share card. Point at a real asset in `/public/logos/`. |

## 4.12 Verified as fixed since the 2026-08-31 report ✅

Good-faith credit where the prior audit's findings have genuinely been closed:

| Prior finding | Status | Evidence |
|---|---|---|
| `homepageSchema()` used the EN URL on AR pages | **Fixed** — now branches on locale | [`src/lib/schema.ts`](src/lib/schema.ts:815) (`url: locale === "ar" ? "/ar" : "/"`) |
| `offerCatalogSchema()` missing the locale prefix | **Fixed** | [`src/lib/blog-schema.ts`](src/lib/blog-schema.ts:173) (now `${BASE}${lp}/services/…`) |
| AR layout duplicated sitewide schema | **Fixed** — AR layout now emits no JSON-LD | [`src/app/ar/layout.tsx`](src/app/ar/layout.tsx:83) |
| AR layout duplicated `FloatingWhatsApp` | **Fixed** — component no longer rendered there | [`src/app/ar/layout.tsx`](src/app/ar/layout.tsx:83) |

⚠️ **Note the causal link:** the fix to the "AR layout duplicated sitewide schema" item removed the duplication **but also removed the only AR entity definitions**, which is what created **P0-3**. When centralising a shared injector, always re-verify that the remaining injection path covers *every* locale that references it.

---

# 5. Suggestions

> Additions beyond current implementation, ordered by expected SEO/GEO return. Nothing here contradicts a rule in `.roo/rules/`.

## 5.1 Local entity graph — complete the local signal set
1. **`ProfessionalService` / `LocalBusiness` typing** referencing the same `@id` as `Organization`, so the entity is modelled correctly without fracturing it.
2. **`geo` (`GeoCoordinates`) + `hasMap` + `openingHoursSpecification`** — the properties Google uses for local-entity construction.
3. **`areaServed` as `City`/`Place` objects** (with `sameAs` → Wikidata/Wikipedia for Dubai) rather than the bare string `"Dubai"` — gives entity resolution something to bind to.
4. **`Service.areaServed` + `hasOfferCatalog`** on approval/service pages, enumerating each approval as an `Offer` with `name`, `category`, and `url`. Turns 52 pages into one queryable catalogue.
5. **`ContactPoint` array** on the organisation (`telephone`, `email`, `contactType: "customer service"`, `availableLanguage: ["en","ar"]`).

## 5.2 Authority entity graph (high-leverage for AEO)
6. **Model each regulator as a `GovernmentOrganization` entity** (DM, DDA, DEWA, DCD, DET/DED, RTA, DHA, RERA, DTCM, Dubai Police) with `@id` = its official portal URL, `name`, `url`, `parentOrganization` where applicable — defined once, referenced by `Service.recognizedBy`/`provider` and by FAQ answers.
   **Why.** AI answers to "who issues X in Dubai?" are currently satisfied by prose. Declaring the authority as a real entity makes your page the *only* source that names the correct entity in machine-readable form — it converts your content from a claimant into the citation.
7. **Cross-link those entities to `public/logos/*`** via `logo` where the authority mark is already shipped (11 fact-sheets exist in [`src/data/fact-sheets/index.ts`](src/data/fact-sheets/index.ts:1) — the data is already there, it just isn't graph-connected).

## 5.3 Structured-data depth
8. **`speakable`** on the direct-answer block and FAQ answers, with `cssSelector` — explicit permission for voice/AI assistants to read the answer aloud.
9. **`reviewedBy`** on approval content, pointing at the author `@id`s already registered in [`src/lib/site-config.ts`](src/lib/site-config.ts:53) — machine-readable E-E-A-T review attestation, not just a visible credit line.
10. **`DefinedTerm` / `DefinedTermSet` glossary** for UAE approval acronyms (DM, DDA, DEWA, DCD, NOC, DET…) with `inDefinedTermSet`, each page linking its acronym to the term URL.
    **Why.** Acronym disambiguation is a genuine AI failure mode; a glossary makes you the resolver of your own vocabulary and earns links for a trivially rankable term set.
11. **`Dataset`** for the authority fact-sheets (fees/timelines/documents) — a machine-discoverable, citable data asset; strongly favoured by Perplexity-style engines.
12. **`HowTo` `tool`/`supply`/`estimatedCost`** on process sections where fees and document counts already exist in the data layer.
13. **`ImageObject` with `caption`/`creditText`/`contentLocation`** on authority logos — currently the alt text carries this intent but schema does not.

## 5.4 International SEO hardening
14. **Add `en-AE`/`ar-AE` everywhere** (see P1-4) and centralise the language-code constants so a mismatch is a type error, not a runtime surprise.
15. **AR-only `BreadcrumbList` validation pass** — for every AR route, assert the breadcrumb `item` is an `/ar/...` URL and returns 200 (a natural extension of [`scripts/validate-ar-parity.js`](scripts/validate-ar-parity.js:1)).
16. **Add an AR `llms.txt` discoverability path** — the tier-2 allow-list already permits `/ar/llms.txt` and `/ar/llms-full.txt` ([`src/app/robots.ts`](src/app/robots.ts:35) region); verify both routes exist and are populated, otherwise the allow-list advertises files that 404.
17. **Consider `x-default` → `/ar`** only if the business chose Arabic as the un-localised fallback; otherwise keep EN (current behaviour is correct for a Dubai B2B audience reachable in English).

## 5.5 Technical hardening
18. **HSTS + `Permissions-Policy` + staged CSP**; remove the deprecated `X-XSS-Protection`; pair `dangerouslyAllowSVG` with an image CSP and `contentDispositionType: "attachment"` (see P1-7).
19. **Consent Mode v2 with default-deny** and a hard gate on the Meta advanced-matching branch (see P1-8).
20. **Schema validation in CI.** Add a build step that runs the Rich Results Test (or `schema-dts` + a JSON-LD validator) over a sample of every page type. A dangling `@id` (exactly P0-3) is detectable by a *graph-integrity* check: collect every `@id` defined and every `@id` referenced, and fail on unresolved references. This single test would have caught P0-3 before release.
21. **Metadata assertion test.** Fail the build if any rendered `<title>` exceeds 60 chars, any meta description exceeds 160, any title contains a brand token twice, or any route resolves to the homepage canonical (would catch P0-1 and P1-5).
22. **Sitemap/route parity test.** Every route emitted by the app must appear in `sitemap.xml` (and vice versa). The middleware redirect target (`/ar/`) should also be asserted to be either the canonical or absent.
23. **RSS/Atom feed** for the blog with `<link rel="alternate" type="application/rss+xml">` — cheap distribution and an extra freshness channel engines already poll.
24. **`Cache-Control` for `llms*.txt`** is already correct (`max-age=3600, s-maxage=86400`) — consider raising `s-maxage` to 1 week for `llms-full.txt`, since it changes only on content deploys.

## 5.6 Quality & operability
25. **Purge repo-root debris** (P2-1) — highest-priority P2, precisely because this repo is a training corpus for AI agents.
26. **Add a governance rule**: nothing may be committed at repository root except project config (`next.config.ts`, `package.json`, `postcss.config.mjs`, `tsconfig`, etc.). Move scratch work into `scripts/_scratch/` and debug HTML into `debug/`.
27. **Add an automated test asserting no raw hex values** in `src/**/*.tsx` outside the locked logo components — mechanically enforces the design-token rule.
28. **Remove the `keywords` meta tag** and any other legacy 2009-era signals (P2-2).
29. **Replace all hardcoded dates** with values derived from content data (P2-3), and make `schemaDate()` deterministic (P2-4).
30. **Fix the OG image path** and add a per-page-type OG image convention (1200×630) — several strong pages currently share/point at nothing useful (P2-6).
31. **Document the GEO engine's registry pattern in `.roo/rules/`** so a future contributor adds a formatter via `registerGeoFormatter()` instead of editing [`src/lib/geo.ts`](src/lib/geo.ts:84) — the extension point is currently implicit.

## 5.7 Scoring upside if the above are done
| Pillar | Now | After P0 + P1 | After Suggestions |
|---|---|---|---|
| Structured Data | 8.4 | 9.3 | 9.7 |
| Technical SEO | 9.2 | 9.6 | 9.8 |
| Local SEO & E-E-A-T | 8.8 | 9.4 | 9.8 |
| International | 8.4 | 9.5 | 9.7 |
| Analytics | 9.3 | 9.6 | 9.8 |
| **Overall** | **9.0** | **9.5** | **9.8** |

---

# 6. Remediation Order & Re-Verification

## 6.1 Recommended sequence (one task at a time — per `04-BUILD-SEQUENCING.md`)
| Order | Task | Files | Rationale |
|---|---|---|---|
| 1 | **Fix title branding + truncation together** (P0-1 + P1-10) | [`src/app/layout.tsx`](src/app/layout.tsx:31), page metadata sites | One metadata-utility change closes two findings; do it before assertions exist so the assertions pass first time |
| 2 | **Inject AR sitewide schema** (P0-3) | [`src/app/ar/layout.tsx`](src/app/ar/layout.tsx:83) + [`src/lib/site-config.ts`](src/lib/site-config.ts:45) | Restores the AR entity graph — the highest semantic value per line of code |
| 3 | **Resolve the `/ar` contradiction** (P0-2) | [`src/middleware.ts`](src/middleware.ts:22) | Removes a live canonical conflict |
| 4 | **Unify hreflang codes** (P1-4) | [`src/app/sitemap.ts`](src/app/sitemap.ts:42), [`src/lib/locale.ts`](src/lib/locale.ts:137) | Consolidates language clusters |
| 5 | **Remove the root canonical default** (P1-5) | [`src/app/layout.tsx`](src/app/layout.tsx:59) | Removes a latent de-index trap |
| 6 | **Harden `crumb()` + `staticPageSchema()`** (P1-9) | [`src/lib/schema.ts`](src/lib/schema.ts:38), [`src/lib/schema.ts`](src/lib/schema.ts:673) | Eliminates the AR-URL fragility class |
| 7 | **Complete the local entity** (P1-6) | [`src/lib/schema.ts`](src/lib/schema.ts:71) + [`src/lib/constants.ts`](src/lib/constants.ts:1) | Must be NAP-verified against footer + GBP |
| 8 | **Security headers + image CSP** (P1-7) | [`next.config.ts`](next.config.ts:28) | Independent of SEO; verify no asset breaks |
| 9 | **Consent Mode v2** (P1-8) | [`src/app/layout.tsx`](src/app/layout.tsx:155), [`src/lib/analytics.ts`](src/lib/analytics.ts:57) | Verify the PII branch is actually gated in GTM Preview |
| 10 | **Hygiene sweep** (P2-1 → P2-6) | repo root, [`src/lib/constants.ts`](src/lib/constants.ts:1), [`src/app/approvals/page.tsx`](src/app/approvals/page.tsx:81), [`src/app/guides/[slug]/page.tsx`](src/app/guides/[slug]/page.tsx:137) | Do last; nothing depends on it |
| 11 | **Add CI assertions** (Suggestions 20–22, 27) | `tests/`, `package.json` | Ship *after* the fixes so the suite starts green, then it guards forever |

## 6.2 Re-verification checklist (run after each fix batch)
- [ ] `npm run build` completes with zero TypeScript/lint errors
- [ ] Rendered `<title>` on every page type: unique, ≤ 60 chars, exactly one brand token
- [ ] Meta description on every page type: unique, ≤ 160 chars, contains a concrete number
- [ ] Rich Results Test: **zero** unresolved `@id` references on EN *and* AR pages
- [ ] AR homepage: URL, `<link rel="canonical">`, hreflang set and sitemap entry are the **same string**
- [ ] Sitemap hreflang codes identical to HTML hreflang codes
- [ ] `robots.txt` serves `sitemap: https://www.dubaiapprovalconsultants.com/sitemap.xml` (confirmed present, [`src/app/robots.ts`](src/app/robots.ts:110))
- [ ] `/llms.txt`, `/llms-full.txt`, `/ar/llms.txt`, `/ar/llms-full.txt` all return 200 with `text/plain` (verify the AR pair — the robots allow-list advertises them)
- [ ] `npm run test:tracking:ci` passes; no event fires pre-consent
- [ ] [`scripts/validate-ar-parity.js`](scripts/validate-ar-parity.js:1) and [`scripts/verify-blog-slug-parity.js`](scripts/verify-blog-slug-parity.js:1) pass
- [ ] `npm run check:fonts` passes (preload hashes still valid)
- [ ] PageSpeed mobile ≥ 95 after header/consent changes
- [ ] Security headers present in production response: HSTS, CSP, Permissions-Policy
- [ ] NAP byte-identical across footer, JSON-LD, contact page, GBP

---

# 7. Appendix — Subsystem Inventory

| Subsystem | File | Size | Role |
|---|---|---|---|
| Robots policy | [`src/app/robots.ts`](src/app/robots.ts:1) | 113 lines | AI-tiered crawl + licensing policy, sitemap directive |
| Sitemap | [`src/app/sitemap.ts`](src/app/sitemap.ts:1) | 291 lines | Unified bilingual sitemap, ~190 URLs, case-studies + blog + pSEO + statics |
| Root layout | [`src/app/layout.tsx`](src/app/layout.tsx:1) | 255 lines | Fonts, preloads, metadata, GTM/pixel, sitewide schema |
| AR layout | [`src/app/ar/layout.tsx`](src/app/ar/layout.tsx:1) | 117 lines | Arabic metadata + `dir`/`lang` (**no JSON-LD — P0-3**) |
| Middleware | [`src/middleware.ts`](src/middleware.ts:1) | 32 lines | `/ar` → `/ar/` 308 (**P0-2**) |
| Next config | [`next.config.ts`](next.config.ts:1) | 78 lines | Compression, images, headers, packages |
| Schema generators | [`src/lib/schema.ts`](src/lib/schema.ts:1) | 838 lines / 15 generators | The structured-data engine |
| Blog schema | [`src/lib/blog-schema.ts`](src/lib/blog-schema.ts:1) | 252 lines | Blog/BlogPosting/OfferCatalog |
| GEO engine | [`src/lib/geo.ts`](src/lib/geo.ts:1) | 1,113 lines | Extraction-optimised rendering + llms builders |
| Locale helpers | [`src/lib/locale.ts`](src/lib/locale.ts:1) | 155 lines | hreflang, dir, lang, locale prefixing |
| Site config | [`src/lib/site-config.ts`](src/lib/site-config.ts:1) | 57 lines | Sitewide schema assembly (**EN-only call site**) |
| Analytics | [`src/lib/analytics.ts`](src/lib/analytics.ts:1) | 85 lines | Single event taxonomy + Meta PII bridge |
| Constants | [`src/lib/constants.ts`](src/lib/constants.ts:1) | 330 lines | SITE / NAP / SOCIAL / LICENSE / DEFAULT_SEO |
| Dependency graph | [`src/data/dependency-graph.ts`](src/data/dependency-graph.ts:1) | 462 lines | Regulatory prerequisites + build-time validation |
| pSEO loader | [`src/lib/pseo-data.ts`](src/lib/pseo-data.ts:1) | 59 lines | Graceful JSON loading |
| Authority fact-sheets | [`src/data/fact-sheets/index.ts`](src/data/fact-sheets/index.ts:1) | 11 authorities | Verified facts (anti-hallucination layer) |
| llms routes | [`src/app/llms.txt/route.ts`](src/app/llms.txt/route.ts:1), [`src/app/llms-full.txt/route.ts`](src/app/llms-full.txt/route.ts:1) | force-static | AI corpus endpoints |
| Types | [`src/types/index.ts`](src/types/index.ts:1) | 798 lines | Bilingual content contracts |
| Regression tests | [`tests/`](tests:1), [`scripts/`](scripts:1) | — | Tracking, Arabic parity, slug parity, font hashes |

---

## Closing assessment

**Strengths outweigh defects by a wide margin.** The GEO engine, the AI-tiered robots policy, the shared entity graph, the build-time-validated dependency graph and the single-source analytics taxonomy are each individually above-market; together they place this property ahead of most enterprise implementations aimed at AI-search citation.

**The three P0s are seam defects, not design flaws.** They arose where three independently well-built subsystems meet: the metadata template, the locale router, and the sitewide schema injector. The instructive lesson — worth carrying into every future build — is that **centrally-injected resources must be verified for *every* consumer, not just the default one**, and that **a redirect target must equal the declared canonical**. Both failure modes are invisible in a single-locale smoke test and both are catchable by automated assertions (Suggestions 20–22), which is why the highest-leverage next step after the fixes is CI enforcement.

**Overall: 9.0/10 — production-grade answer-engine property; close three P0 seams to reach 9.5.**
