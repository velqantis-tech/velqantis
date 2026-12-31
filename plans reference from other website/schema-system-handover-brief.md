# Schema System Handover Brief — Master Specification for Claude Code

> **Purpose:** This is the complete input specification to hand to Claude Code (or any implementation agent) to design, build, and validate a **highly consistent, contradiction-free, best-practice structured-data (JSON-LD) system** for a website — sitewide and for every page template.
>
> **How to use this file:**
> 1. Fill in every `<<< FILL >>>` placeholder in Section 2 (and anywhere else marked).
> 2. Delete nothing. Section 1, Sections 3–12, and the appendices are the **rules** — they must not be edited by the implementing agent.
> 3. Hand the completed file to Claude Code as the authoritative brief. Treat it as a contract, not a suggestion.
>
> **Status:** Template — awaiting project-specific values.
> **Owner:** <<< FILL: your name / role >>>
> **Last updated:** <<< FILL: YYYY-MM-DD >>>

---

## Table of Contents

1. [Prime Directive & Definition of Done](#1-prime-directive--definition-of-done)
2. [Required Inputs — The Information You Must Supply](#2-required-inputs--the-information-you-must-supply)
   - 2.1 [Bucket 1 — Entity & Identity Facts](#21-bucket-1--entity--identity-facts)
   - 2.2 [Bucket 2 — URL & Architecture Contract](#22-bucket-2--url--architecture-contract)
   - 2.3 [Bucket 3 — Page-Type to Schema Stack Matrix](#23-bucket-3--page-type-to-schema-stack-matrix)
   - 2.4 [Bucket 4 — Content Data Contract](#24-bucket-4--content-data-contract)
   - 2.5 [Bucket 5 — Entity Graph & @id Law](#25-bucket-5--entity-graph--id-law)
   - 2.6 [Bucket 6 — Rendering & Injection Contract](#26-bucket-6--rendering--injection-contract)
   - 2.7 [Bucket 7 — Governance & Validation Gates](#27-bucket-7--governance--validation-gates)
   - 2.8 [Bucket 8 — Business Rules & Forbidden Patterns](#28-bucket-8--business-rules--forbidden-patterns)
   - 2.9 [Bucket 9 — Scope Fence / Non-Goals](#29-bucket-9--scope-fence--non-goals)
   - 2.10 [Bucket 10 — Required Deliverables](#210-bucket-10--required-deliverables)
3. [Six Decisions That Must Be Made Before Any Code](#3-six-decisions-that-must-be-made-before-any-code)
4. [Reference Schema Stack by Page Type](#4-reference-schema-stack-by-page-type)
5. [Entity Graph & Reference Law (Normative)](#5-entity-graph--reference-law-normative)
6. [Architecture & Generation Pipeline](#6-architecture--generation-pipeline)
7. [Implementation Patterns](#7-implementation-patterns)
8. [Validation Gates — CI Test Specification](#8-validation-gates--ci-test-specification)
9. [Anti-Pattern Catalogue — Do Not Repeat](#9-anti-pattern-catalogue--do-not-repeat)
10. [Expert Caveats That Govern Scope](#10-expert-caveats-that-govern-scope)
11. [Execution Order for the Implementing Agent](#11-execution-order-for-the-implementing-agent)
12. [Acceptance Checklist](#12-acceptance-checklist)
- [Appendix A — Fill-In Worksheet](#appendix-a--fill-in-worksheet)
- [Appendix B — Copy-Paste Brief Skeleton](#appendix-b--copy-paste-brief-skeleton)

---

## 1. Prime Directive & Definition of Done

**Prime directive:** Produce **one internally consistent entity graph** that every page references, with **zero contradictions** between schema nodes, zero contradictions between schema and visible content, and zero contradictions between schema and the site's own metadata/canonicals/NAP.

**Definition of done** — the system is only complete when all of the following are true:

- [ ] Every page template emits exactly one JSON-LD graph, assembled from typed generators, containing no hand-written JSON.
- [ ] Every `@id` is defined **at most once** in any rendered document, and every `{"@id": ...}` reference resolves to either (a) a node in the same document or (b) a documented global entity.
- [ ] NAP values are byte-for-byte identical across: constants file, every schema node, footer, contact page, and Google Business Profile.
- [ ] Every field marked as *visible-parity* in Bucket 4 appears word-for-word in the rendered HTML.
- [ ] No hostname, URL, phone number, or entity name is hardcoded outside the single constants module.
- [ ] The CI schema test suite in Section 8 passes on representative routes for every template.
- [ ] `SCHEMA-GRAPH.md` lists every `@id`, its type, its definition site, and every template that references it.
- [ ] Google Rich Results Test and the Schema Markup Validator report no errors on one URL per template.

**Non-negotiable process rule:** ONE file at a time. Fully implemented, built, tested, verified, then proceed. Never edit two schema-related files in the same pass.

---

## 2. Required Inputs — The Information You Must Supply

Fill in every `<<< FILL >>>`. Buckets 1–4 are **facts about your project** (only you can supply them). Buckets 5–10 are **rules** the agent must follow (already written — do not weaken them).

### 2.1 Bucket 1 — Entity & Identity Facts

The "who". This feeds `Organization` / `LocalBusiness` and every `provider`, `publisher`, `author` reference.

| Field | Value | Notes |
|---|---|---|
| Legal entity name | `<<< FILL >>>` | As registered |
| Trading name | `<<< FILL >>>` | Public-facing |
| Brand / short name | `<<< FILL >>>` | Used in `WebSite.name` |
| Alternate names / abbreviations | `<<< FILL >>>` | `alternateName` array |
| Primary `@type` | `<<< FILL: Organization \| LocalBusiness \| ProfessionalService \| ... >>>` | Pick ONE primary |
| Secondary `@type` (if any) | `<<< FILL or NONE >>>` | Must be `@id`-linked, never a duplicate NAP |
| Street address | `<<< FILL >>>` | Byte-for-byte |
| Locality (city) | `<<< FILL >>>` | |
| Region / emirate / state | `<<< FILL >>>` | |
| Postal code | `<<< FILL or empty >>>` | Empty string if not applicable |
| Country (ISO-3166 alpha-2) | `<<< FILL: e.g. AE >>>` | Never a country name |
| Phone (E.164) | `<<< FILL: +971... >>>` | Digits and leading `+` only |
| WhatsApp (E.164) | `<<< FILL or NONE >>>` | |
| Email | `<<< FILL >>>` | |
| Geo coordinates | `<<< FILL: lat, long >>>` | If a physical premises |
| `areaServed` | `<<< FILL: city / region / country >>>` | |
| Opening hours | `<<< FILL >>>` | Real values only |
| Currency & `priceRange` | `<<< FILL >>>` | e.g. `AED` |
| Logo — square URL (≥112×112) | `<<< FILL: absolute URL on canonical host >>>` | Must match canonical domain |
| Logo — wide URL | `<<< FILL >>>` | |
| `sameAs` — verified profiles | `<<< FILL: list >>>` | LinkedIn, GBP CID, Wikidata, YouTube, Crunchbase… |
| License / credential number | `<<< FILL >>>` | |
| License issuer | `<<< FILL >>>` | |
| License issue / expiry date | `<<< FILL >>>` | |
| License verification URL | `<<< FILL >>>` | |
| Founding date | `<<< FILL or OMIT >>>` | Real only |
| Employee count | `<<< FILL or OMIT >>>` | Real only |
| Awards / certifications | `<<< FILL or OMIT >>>` | Real, verifiable only |
| GBP place ID / CID / review link | `<<< FILL or OMIT >>>` | Never self-mark `aggregateRating` without on-page reviews |
| Multi-location? | `<<< FILL: YES/NO >>>` | If YES: each branch own `@id` + `parentOrganization` |
| Authors (Person entities) | `<<< FILL: name, role, credentials, sameAs >>>` | One registry entry per real person |

> **Rule:** `sameAs` may contain external profile URLs. An external profile URL must **never** be used as an `@id`. `@id` values only ever point to entities this site defines.

### 2.2 Bucket 2 — URL & Architecture Contract

| Field | Value |
|---|---|
| Canonical host (with or without `www`) | `<<< FILL >>>` |
| Protocol | `<<< FILL: https only >>>` |
| Trailing-slash policy | `<<< FILL: no trailing slash \| trailing slash >>>` |
| Default locale + URL form | `<<< FILL: e.g. en at root >>>` |
| Additional locales + prefix | `<<< FILL: e.g. ar at /ar >>>` |
| `hreflang` set incl. `x-default` | `<<< FILL >>>` |
| Entity scope across locales | `<<< FILL: global single entity \| per-locale entities >>>` |
| Page types + URL patterns | `<<< FILL >>>` |
| Slug rules (case, separators, max length) | `<<< FILL >>>` |
| Noindex routes (thank-you, search, params, faceted) | `<<< FILL >>>` |
| Pagination / query-param policy | `<<< FILL >>>` |
| Sitemap route set | `<<< FILL >>>` |
| Framework & rendering model | `<<< FILL: e.g. Next.js App Router, SSG/ISR >>>` |

### 2.3 Bucket 3 — Page-Type to Schema Stack Matrix

**This is the single highest-value artifact in the brief.** One row per **template**, not per page. Fill in the project-specific URL pattern; the type recommendations in Section 4 are the default.

| # | Template | URL pattern | Primary entity | Extra required types | Forbidden types |
|---|---|---|---|---|---|
| 1 | Home | `<<< FILL >>>` | `<<< FILL >>>` | `<<< FILL >>>` | `<<< FILL >>>` |
| 2 | Hub / listing | `<<< FILL >>>` | | | |
| 3 | Service / detail | `<<< FILL >>>` | | | |
| 4 | Q&A / guide | `<<< FILL >>>` | | | |
| 5 | Article / blog post | `<<< FILL >>>` | | | |
| 6 | Author profile | `<<< FILL >>>` | | | |
| 7 | Case study | `<<< FILL >>>` | | | |
| 8 | Contact | `<<< FILL >>>` | | | |
| 9 | About | `<<< FILL >>>` | | | |
| 10 | Glossary / definition | `<<< FILL >>>` | | | |
| 11 | Comparison | `<<< FILL >>>` | | | |
| 12 | Product / PDP | `<<< FILL or N/A >>>` | | | |
| 13 | Video page | `<<< FILL or N/A >>>` | | | |
| 14 | Event | `<<< FILL or N/A >>>` | | | |
| 15 | `<<< FILL: any other >>>` | | | | |

**Also supply per template:** which file/component generates its schema, and what the `mainEntity` node is.

### 2.4 Bucket 4 — Content Data Contract

| Item | Value |
|---|---|
| Single-source-of-truth files (constants) | `<<< FILL >>>` |
| Per-type field → source map | `<<< FILL >>>` |
| Authored vs derived fields | `<<< FILL >>>` |
| **Visible-parity fields** (must appear on page word-for-word) | `<<< FILL: FAQ Q&As, HowTo steps, author name+credential, datePublished, dateModified, price ranges >>>` |
| `datePublished` source | `<<< FILL >>>` |
| `dateModified` source + owner | `<<< FILL >>>` |
| Author registry model | `<<< FILL >>>` |

### 2.5 Bucket 5 — Entity Graph & @id Law

**Normative — do not weaken.**

1. **One base-URL constant.** No hostname or URL may be hardcoded in any generator. *(Real-world failure: a homepage generator that hardcodes `url: "/"` silently points every locale's homepage schema at one URL.)*
2. **Fixed `@id` naming scheme** (see Section 5).
3. **Exactly one definition per `@id` per rendered document.** *(Real-world failure: a nested layout re-injecting the root layout's sitewide nodes produces duplicate `Organization` definitions.)*
4. **Locale rule:** either one global entity reused everywhere, or per-locale entities that are *always actually emitted in that locale's document*. Never emit a reference to an entity defined only in another locale's tree. *(Real-world failure: locale-prefixed `@id` references such as `/ar/#organization` become dangling once the AR block is removed.)*
5. **Reference direction:** pages point *to* entities. Entities never point back to pages.
6. **`@context` once** when assembling a single `@graph`.
7. **Prefer one `@graph` per page.** Document the trade-off if a flat, multi-script approach is chosen instead.
8. **Global entity registration** happens in exactly one place, once, for the whole site (root layout or equivalent).

### 2.6 Bucket 6 — Rendering & Injection Contract

| Item | Value |
|---|---|
| Server-rendered only? | `<<< FILL: YES — no client-only schema >>>` |
| Sitewide injection point (one, global) | `<<< FILL >>>` |
| Per-page injection point | `<<< FILL >>>` |
| Serialization safety requirement | Escape `<`, `>`, `&`, `</script`, U+2028/U+2029 before embedding, or use a vetted serializer |
| Pathname-dependent sitewide injection | **Forbidden.** Server layouts cannot read the pathname without forcing dynamic rendering. |

### 2.7 Bucket 7 — Governance & Validation Gates

| Gate | Requirement |
|---|---|
| CI test suite | Section 8 — automated, runs on every build |
| Google Rich Results Test | One URL per template, zero errors |
| Schema Markup Validator (validator.schema.org) | One URL per template, zero errors |
| Search Console > Enhancements | Monitor after launch |
| `SCHEMA-GRAPH.md` | Every `@id`, type, definition site, referencing templates |
| Change control | Adding or changing a type requires updating: matrix + test + `SCHEMA-GRAPH.md` in the **same** PR |
| `dateModified` policy | Only updated on genuine content change; must match the visible date |

### 2.8 Bucket 8 — Business Rules & Forbidden Patterns

**Hard prohibitions:**

- Never fabricate `aggregateRating`, `reviewCount`, `review`, `award`, `foundingDate`, or `numberOfEmployees`.
- Never mark up content that is not visible on the page.
- Never define the same entity twice with differing values.
- Never emit an `@id` reference that nothing defines in that document.
- Never place two overlapping primary entities on one page (e.g. `FAQPage` + `QAPage`; `Product` + `Service`).
- Never reuse one `FAQPage` block across multiple URLs.
- Never hand-write JSON-LD in a page or component — always go through a generator.
- Never use inline styles or bypass the project's constants module to inject values into schema.

### 2.9 Bucket 9 — Scope Fence / Non-Goals

The implementing agent **must not** touch, in the schema task:

- Meta title/description/OG/Twitter work (separate concern)
- Design tokens, colours, typography, spacing
- Page copy or content rewriting
- Analytics, GTM, pixels
- i18n routing or locale-prefix mechanics
- Any file outside the deliverables listed in Bucket 10

### 2.10 Bucket 10 — Required Deliverables

| # | Deliverable | Purpose |
|---|---|---|
| 1 | `types/schema.ts` | Typed interfaces for every node type |
| 2 | `lib/schema.ts` | Pure per-node generators; zero page awareness |
| 3 | `lib/schema-graph.ts` | Per-template assemblers returning one `@graph` |
| 4 | `lib/constants.ts` | The only place hosts, NAP, socials, licences live |
| 5 | `lib/jsonld.tsx` (or equivalent) | The single safe injection component |
| 6 | `tests/schema/*.spec.ts` | The CI assertions in Section 8 |
| 7 | `plans/SCHEMA-SYSTEM-SPEC.md` | Matrix + graph map + decision log |
| 8 | `SCHEMA-GRAPH.md` | Living `@id` registry |
| 9 | Golden fixtures per template | Committed rendered-output examples for regression |

---

## 3. Six Decisions That Must Be Made Before Any Code

The implementing agent must surface these and get an explicit answer. Leaving them implicit is how contradictions enter the system.

| # | Decision | Options | Chosen |
|---|---|---|---|
| 1 | Primary entity type | `Organization` vs `LocalBusiness` vs `ProfessionalService` (or one primary + `@id`-linked secondary) | `<<< FILL >>>` |
| 2 | Entity scope across locales | One global entity vs per-locale entities (always emitted) | `<<< FILL >>>` |
| 3 | Graph shape | Single `@graph` per page (recommended) vs flat multiple scripts | `<<< FILL >>>` |
| 4 | `dateModified` provenance | Git-derived vs CMS field vs manual, and who guarantees visible-date parity | `<<< FILL >>>` |
| 5 | `@id` convention for pages | Page URL as `@id` vs `#webpage` fragment (pick ONE, use everywhere) | `<<< FILL >>>` |
| 6 | Author registry ownership | Who maintains it, and is every author a real credentialed person | `<<< FILL >>>` |

---

## 4. Reference Schema Stack by Page Type

Default stack per template. Adjust only with a written reason.

| Template | Primary entity | Required stack | Optional | Forbidden |
|---|---|---|---|---|
| Home | `WebPage` | `WebPage` (→ `#website`), `WebSite`, `Organization` ref, `ItemList` (top categories), `BreadcrumbList` (1 item) | `SearchAction` | `FAQPage` unless a real FAQ is on the page |
| Hub / listing | `CollectionPage` | `CollectionPage`, `ItemList` of children, `BreadcrumbList` | `about` → Organization | `Service` |
| Service / detail page | `Service` | `Service` (→ `#organization`), `WebPage` (`mainEntity` → `#service`), `HowTo`, `FAQPage`, `BreadcrumbList` | `Offer`, `Audience`, `areaServed` | `Product`, `Review` (unless real reviews on page) |
| Q&A / guide page | `QAPage` | `QAPage` (Question + `acceptedAnswer`), `WebPage`, `BreadcrumbList`, `Person` author | `HowTo`, `Speakable` | `FAQPage` on the same page |
| Article / blog post | `BlogPosting` | `BlogPosting`, `WebPage`, `BreadcrumbList`, `Person` author, `ImageObject` | `Speakable`, `VideoObject`, `wordCount` | `QAPage` |
| Author profile | `ProfilePage` | `ProfilePage` (`mainEntity` → `Person`), `Person`, `BreadcrumbList` | `knowsAbout`, `sameAs` cluster | `Organization` |
| Case study | `Article` / `BlogPosting` | Article type, `WebPage`, `BreadcrumbList`, `about` → client/project entity | `CreativeWork` refs | `Review` |
| Contact | `ContactPage` | `ContactPage`, `Organization` with `contactPoint`, `BreadcrumbList` | `GeoCoordinates` | `FAQPage` unless visible |
| About | `AboutPage` | `AboutPage`, `Organization` ref, `BreadcrumbList` | `Person` (team) | duplicate `LocalBusiness` |
| Glossary / definition | `DefinedTermSet` | `DefinedTermSet` + `DefinedTerm[]`, `BreadcrumbList` | — | `Service` |
| Comparison | `WebPage` | `WebPage`, `ItemList`, `BreadcrumbList` | `FAQPage` | `Product` (unless ecommerce) |
| Product / PDP | `Product` | `Product`, `Offer`, `BreadcrumbList` | `AggregateRating` (only with real on-page reviews), `Review`, `Brand` | `Service` |
| Video page | `VideoObject` | `VideoObject`, host page type, `BreadcrumbList` | `Clip`, `SeekToAction` | — |
| Event | `Event` | `Event`, `Place`, `Offers`, `BreadcrumbList` | `Performer`, `Organizer` | — |

**Rule:** one and only one *primary* entity per page. Everything else is supporting and must be `@id`-linked.

---

## 5. Entity Graph & Reference Law (Normative)

### 5.1 Reference graph

```mermaid
graph TD
  ORG["#organization<br/>Organization or LocalBusiness"]
  WEB["#website<br/>WebSite"]
  PERSON["#person-SLUG<br/>Person"]
  PAGE["page URL<br/>WebPage or CollectionPage"]
  SVC["#service<br/>Service"]
  POST["#article<br/>BlogPosting"]
  QA["#qapage<br/>QAPage"]
  FAQ["#faq<br/>FAQPage"]
  HOWTO["#howto<br/>HowTo"]
  CRUMB["#breadcrumb<br/>BreadcrumbList"]

  WEB -->|publisher| ORG
  PAGE -->|isPartOf| WEB
  PAGE -->|about| ORG
  PAGE -->|mainEntity| SVC
  PAGE -->|mainEntity| POST
  PAGE -->|mainEntity| QA
  PAGE -->|hasPart| FAQ
  PAGE -->|hasPart| HOWTO
  PAGE -->|breadcrumb| CRUMB
  SVC -->|provider| ORG
  POST -->|author| PERSON
  QA -->|author| PERSON
  PERSON -->|worksFor| ORG
```

### 5.2 `@id` naming scheme

| Entity | `@id` value |
|---|---|
| Organization | `<BASE>/#organization` (or `<BASE>/<locale>/#organization` if per-locale) |
| WebSite | `<BASE>/#website` |
| Person | `<BASE>/#person-<slug>` |
| Page | the page's own absolute URL (per Decision 5) |
| Service | `<page-url>#service` |
| Article | `<page-url>#article` |
| QAPage | `<page-url>#qapage` |
| FAQPage | `<page-url>#faq` |
| HowTo | `<page-url>#howto` |
| BreadcrumbList | `<page-url>#breadcrumb` |

### 5.3 Invariants (the agent must be able to recite these)

1. `BASE` is derived from one constant. No literal URLs in generators.
2. A node is **defined once** (has `@type` + `@context`/graph membership) and **referenced many times** (`{"@id": ...}` only).
3. Every reference resolves within the document or to a documented global entity.
4. No generated value contradicts another generated value. NAP appears in exactly one source.
5. Visible text and schema text are identical for parity fields.
6. Adding a schema type touches exactly three things: the matrix, the CI test, `SCHEMA-GRAPH.md`.

---

## 6. Architecture & Generation Pipeline

```mermaid
flowchart LR
  A["Data layer<br/>single source of truth"] --> B["Typed content models"]
  B --> C["Per-node generators<br/>pure functions"]
  C --> D["Per-template @graph assemblers"]
  D --> E["Server-rendered injection component"]
  E --> F["Rendered HTML + visible content"]
  F --> G["CI schema tests"]
  G -->|fail| C
  F --> H["Rich Results Test / Schema Validator / GSC"]
  H -->|fail| C
```

**Layer responsibilities:**

| Layer | Owns | Must never |
|---|---|---|
| Data layer | The only copy of NAP, URLs, socials, licences | Contain markup logic |
| Typed models | Shape of content | Contain URLs |
| Per-node generators | One function per schema type, returns a plain object | Know about pages, routes, or locales beyond an explicit parameter |
| Template assemblers | Compose nodes into one `@graph`, resolve `@id`s | Hardcode values |
| Injection component | Safe serialization into a single `<script type="application/ld+json">` | Fetch data or compute business values |

---

## 7. Implementation Patterns

### 7.1 Safe injection (single graph)

```tsx
// lib/jsonld.tsx — the ONLY place a schema script is rendered
export function JsonLd({ graph }: { graph: Record<string, unknown> }) {
  const json = JSON.stringify(graph).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
      suppressHydrationWarning
    />
  );
}
```

### 7.2 Assembly shape

```ts
// lib/schema-graph.ts
export function servicePageGraph(input: ServicePageInput, locale: Locale) {
  const pageUrl = absoluteUrl(pagePath(input.slug, locale), locale);
  const nodes = [
    organizationSchema(locale),          // global entity (emitted once sitewide)
    websiteSchema(locale),               // global entity
    webPageSchema({ url: pageUrl, title: input.title, description: input.description,
                    dateModified: input.dateModified, aboutRef: `${pageUrl}#service` }, locale),
    serviceSchema({ name: input.name, description: input.description,
                    providerRef: organizationId(locale), category: input.category },
                  pageUrl, locale),
    howToSchema(input.steps, pageUrl),
    faqPageSchema(input.faqs, pageUrl),
    breadcrumbList([ ... ], locale),
  ];
  return { "@context": "https://schema.org", "@graph": dedupeById(nodes) };
}
```

### 7.3 Rules the agent must code

- `dedupeById()` — throws in development if two nodes share an `@id` with different content.
- `assertResolvable()` — development-mode check that every `{"@id": x}` reference has a definition.
- All URL construction goes through one `absoluteUrl(path, locale)` helper.
- All locale branches go through one `localePrefix(locale)` helper — never inline ternaries scattered across modules.

---

## 8. Validation Gates — CI Test Specification

The test suite is a **deliverable**, not optional. It must, for one representative URL of every template:

| # | Assertion | Failure means |
|---|---|---|
| 1 | Fetch built HTML; extract all `application/ld+json` blocks; parse each as JSON | Malformed or unescaped JSON |
| 2 | Every `@id` is unique within the document, and no `@id` is defined with conflicting values | Duplicate entity definition |
| 3 | Every `{"@id": ...}` reference resolves in-document or to a documented global entity | Dangling reference |
| 4 | Exactly one primary entity per template, matching the matrix in Section 4 | Contradictory/overlapping types |
| 5 | NAP fields in schema are byte-equal to the constants module | NAP drift |
| 6 | All URLs in the graph start with the canonical host and follow the trailing-slash policy | Hardcoded / relative URLs |
| 7 | All page-scoped URLs include the correct locale prefix | Locale leak |
| 8 | Visible-parity fields are present in the rendered HTML text and match schema text | Schema marks up invisible content |
| 9 | `BreadcrumbList` position sequence is contiguous from 1 and every `item` resolves to a real route | Broken breadcrumbs |
| 10 | `Organization`/`WebSite` appear **exactly once** in the document | Duplicate sitewide injection |

**Manual gates:** Rich Results Test + Schema Markup Validator per template; Search Console Enhancements post-launch.

---

## 9. Anti-Pattern Catalogue — Do Not Repeat

Real failures observed in a comparable production codebase. Each has a structural fix.

| Anti-pattern | Symptom | Structural fix |
|---|---|---|
| Nested layout re-injects sitewide nodes | Two `Organization` nodes, two copies of a floating widget | One global injection point; nested layouts never re-emit global entities |
| Locale-prefixed `@id` references to entities not emitted in that locale | `/ar/#organization` referenced, never defined | Decision 2: either emit per-locale entities everywhere, or use one global entity |
| Hardcoded URL inside a generator | Homepage schema points every locale at one URL | One `absoluteUrl(path, locale)` helper |
| A second schema module drifting from the first | Blog schema omits the locale prefix the main module adds | One assembler layer; modules never format URLs themselves |
| External profile URL used as an `@id` | Entity splits; Graph unresolved | `@id` = own site only; external profiles live in `sameAs` |
| Marking up FAQ text that differs from visible text | Manual action risk; AI extraction mismatch | Automated parity assertion (Section 8, #8) |
| Self-serving `aggregateRating` with no on-page reviews | Policy violation | Rate only when reviews are visible and genuine |
| Mixed `@id` conventions (URL here, fragment there) | Unpredictable entity merging | Decision 5 — one convention |

---

## 10. Expert Caveats That Govern Scope

1. **Structured data is an eligibility and entity-understanding layer, not a ranking factor.** Google's rich-result *display* support has narrowed over time — FAQ rich results now render only for well-known authoritative government and health sites, and HowTo rich results were deprecated. The markup remains valid, inexpensive, and valuable for entity resolution and AI pipelines. Justify the system by **consistency and entity clarity**, never by "rich snippets."

2. **AI answer engines parse rendered HTML text far more than JSON-LD.** ChatGPT Search, Perplexity, and Google AI Overviews primarily consume headings, `<table>`, `<ul>`/`<ol>`, and self-contained direct-answer paragraphs. This makes **visible-parity** (Bucket 4) the single most important constraint in this brief, and it makes investment in structured HTML content higher-leverage than adding more schema types.

3. **Keep dates honest.** `dateModified` must never be bumped artificially; it must match the visible "last updated" and reflect a real content change.

4. **Breadcrumbs and sitewide entities are the highest-value, lowest-risk nodes.** They are always safe, always parseable, and always improve entity clarity. Start there.

---

## 11. Execution Order for the Implementing Agent

Strict sequence. One file at a time. Build and verify between each step.

1. Read this entire brief. Confirm the six decisions in Section 3 are answered. If any is unanswered, stop and ask.
2. Create `lib/constants.ts` (single source of truth). Verify no literal URLs exist elsewhere yet.
3. Create `types/schema.ts`.
4. Create `lib/jsonld.tsx` with safe serialization.
5. Create `lib/schema.ts` — global entity generators first (`organizationSchema`, `websiteSchema`, `personSchema`).
6. Register global entities exactly once at the global injection point. Verify one-copy output.
7. Add per-page generators (`webPageSchema`, `serviceSchema`, `faqPageSchema`, `howToSchema`, `qaPageSchema`, `breadcrumbList`).
8. Create `lib/schema-graph.ts` with `dedupeById()` and `assertResolvable()`.
9. Implement template assemblers in the order of Section 4 (Home → Hub → Service → Q&A → Article → Author → Contact → About → rest).
10. Write `tests/schema/*.spec.ts` implementing Section 8.
11. Produce `SCHEMA-GRAPH.md` and `plans/SCHEMA-SYSTEM-SPEC.md`.
12. Commit golden fixtures per template.
13. Run manual gates per template. Fix, then re-run.

**Stop conditions:** any duplicate `@id`, any dangling reference, any NAP mismatch, any parity failure, or any unanswered decision → stop and report rather than guessing.

---

## 12. Acceptance Checklist

- [ ] All Section 3 decisions answered and recorded in `SCHEMA-SYSTEM-SPEC.md`
- [ ] All Bucket 1–4 placeholders filled with real, verified values
- [ ] All ten deliverables from Bucket 10 exist
- [ ] All ten CI assertions in Section 8 pass
- [ ] Rich Results Test and Schema Markup Validator clean on one URL per template
- [ ] Zero hardcoded URLs, phone numbers, or entity names outside `lib/constants.ts`
- [ ] `SCHEMA-GRAPH.md` complete and accurate
- [ ] No anti-pattern from Section 9 present in the built HTML
- [ ] No file outside the Bucket 10 scope has been modified

---

## Appendix A — Fill-In Worksheet

Everything the implementer needs, in one place. Delete this appendix after filling Section 2, or keep it as the source of truth.

```
PROJECT:            <<< FILL >>>
CANONICAL HOST:     <<< FILL >>>
FRAMEWORK:          <<< FILL >>>
LOCALES:            <<< FILL >>>

ENTITY TYPE:        <<< FILL >>>
LEGAL NAME:         <<< FILL >>>
TRADING NAME:       <<< FILL >>>
PHONE (E.164):      <<< FILL >>>
EMAIL:              <<< FILL >>>
STREET:             <<< FILL >>>
CITY:               <<< FILL >>>
REGION:             <<< FILL >>>
POSTAL:             <<< FILL >>>
COUNTRY (ISO):      <<< FILL >>>
GEO:                <<< FILL >>>
AREA SERVED:        <<< FILL >>>
HOURS:              <<< FILL >>>
PRICE RANGE:        <<< FILL >>>
LOGO SQUARE URL:    <<< FILL >>>
LOGO WIDE URL:      <<< FILL >>>
SAMEAS:             <<< FILL >>>
LICENSE NO:         <<< FILL >>>
LICENSE ISSUER:     <<< FILL >>>
LICENSE VERIFY URL: <<< FILL >>>
GBP PLACE ID:       <<< FILL >>>

PAGE TEMPLATES:     <<< FILL >>>
PARITY FIELDS:      <<< FILL >>>
DATE MODIFIED SRC:  <<< FILL >>>
AUTHOR REGISTRY:    <<< FILL >>>
```

---

## Appendix B — Copy-Paste Brief Skeleton

Use this when you want to send a short prompt instead of the full file. Attach or reference this document alongside it.

```markdown
# SCHEMA SYSTEM BRIEF — <Project Name>

## 1. Identity
- Legal / trading / brand names: ...
- Entity type(s) + rationale: ...
- NAP (byte-for-byte): ...
- Geo, areaServed, hours, priceRange, currency: ...
- Logo absolute URLs: ...
- sameAs (verified only): ...
- Credentials/licenses + verification URLs: ...

## 2. URL contract
- Canonical host, trailing-slash policy: ...
- Locales, prefix strategy, hreflang, x-default: ...
- Page types + URL patterns: ...
- Noindex routes, sitemap route set: ...

## 3. Page-type to schema matrix
<fill the table>

## 4. Data contract
- Single-source-of-truth files: ...
- Field to source map: ...
- Visible-parity fields: ...
- datePublished / dateModified source + owner: ...
- Author registry model: ...

## 5. Graph law
- @id scheme: ...
- One definition per @id per document: YES
- Locale entity rule: ...
- Reference direction: pages to entities only
- @graph vs flat: ...
- @context policy: ...

## 6. Rendering
- Framework + rendering model: ...
- Injection points (server-rendered only): ...
- Safe serialization requirement: ...

## 7. Validation gates
- CI assertions per Section 8 of the handover brief
- Manual: Rich Results Test, Schema Validator, GSC Enhancements
- SCHEMA-GRAPH.md updated in the same PR as any type change

## 8. Forbidden
- No fabricated ratings, reviews, awards, or dates
- No markup without visible content
- No duplicate entity definitions
- No dangling @id references
- No overlapping primary entities on one page

## 9. Out of scope
- Metadata/OG, design tokens, copy, analytics, i18n routing

## 10. Deliverables
- types/schema.ts, lib/schema.ts, lib/schema-graph.ts, lib/constants.ts,
  lib/jsonld.tsx, tests/schema/*.spec.ts, plans/SCHEMA-SYSTEM-SPEC.md,
  SCHEMA-GRAPH.md, golden fixtures per template
```
