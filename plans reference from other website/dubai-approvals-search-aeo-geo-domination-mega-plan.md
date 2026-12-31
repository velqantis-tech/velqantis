# Dubai Approvals — Search, AEO & GEO Domination Mega Plan

**Domain:** https://www.dubaiapprovalconsultants.com
**Company:** Wasleen Liminal Approval Consultants (trading as Wasleen Approvals)
**Stack:** Next.js 15.2.4 App Router · React 19 · Tailwind CSS v4 (CSS-first tokens) · TypeScript strict · SSG + Route Handlers
**Mission:** Dominate Dubai queries for self-decor, fit-out, interior, authority, free-zone, developer, district, and completion approvals — without thin content, doorway pages, or AI-sounding copy.
**Status:** Architect plan — awaiting approval before Code-mode implementation. Approved. 

---

## 0. Mission & Non-Negotiables

1. **Additive only.** Nothing on the existing, already-ranking site is changed, renamed, or restructured. New routes, new data files, new components, and append-only additions to shared files. Existing pages keep their URLs, content, and schema byte-for-byte.
2. **English only in this plan.** Arabic (`/ar/*`) is built in a separate, later phase after this mega plan is complete and verified.
3. **One page at a time.** Every page is built, verified, and committed before the next begins. No parallel page edits.
4. **No thin content.** Every new page must pass the Anti-Thin Page Contract in §3 before it is considered done.
5. **Zero AI footprint.** Every regulatory claim is grounded in the source registry (`data/sources.json`). No LLM filler, no hype clichés, no copied competitor text.
6. **No fabricated numbers.** Fees, timelines, and document counts come only from fact-sheets (`src/data/fact-sheets/*`) or are marked `needs-review` until a human verifies them.

---

## 1. Architecture Decision

We are building a **two-layer silo** on top of the existing deep-content layer:

1. **Intent hubs (P0)** — 5 beautiful, magazine-style landing pages. Each is a topical pillar that AI answer engines can cite verbatim and that targets the exact high-intent query.
2. **Entity indexes + spokes (P1)** — 4 hub indexes (`/authorities`, `/free-zones`, `/developers`, `/areas`) each with unique spoke pages for the long-tail jurisdiction/constraint queries.
3. **Tools & proof (P2)** — interactive finders/classifiers plus anonymized case logs and rejection teardowns.

The existing [`/approvals`](src/app/approvals/page.tsx:1) (69 pages), [`/guides`](src/app/guides/page.tsx:1) (31 + pSEO), and [`/services`](src/app/services/page.tsx:1) (5) remain the **canonical detail layer**. The new hubs link *down* into them; they never re-publish their content.

```mermaid
flowchart TD
    H[Intent Hub Landing Pages - P0] --> SD[self-decor-approvals]
    H --> IF[interior-fitout-approvals]
    H --> CF[commercial-fitout-approvals]
    H --> RF[restaurant-fitout-approvals]
    H --> VR[villa-renovation-approvals]
    SD --> M1[Self-Decor vs Fit-Out comparison]
    SD --> M2[Authority routing matrix]
    SD --> M3[Free-zone section]
    SD --> M4[Developer NOC section]
    SD --> M5[Area playbooks section]
    M2 --> AP[69 approval detail pages - canonical]
    M3 --> FZ[free-zones entity spokes]
    M4 --> DV[developers entity spokes]
    M5 --> AR[areas entity spokes]
    T[tools-and-proof] --> TF[Authority NOC Sequence Finder]
    T --> TC[Self-Decor vs Fit-Out Classifier]
    T --> CL[Case logs]
    T --> RT[Rejection teardowns]
    AP -. deep link .-> SD
```

### Anti-Duplication Governance (the rule that keeps the site clean)

> **One topic = one canonical URL. Hub pages summarize and link out; they never re-publish a full approval body.**

- An intent hub is a **playbook**: unique intro, direct answer, comparison tables, routing matrix, rejection triggers, and deep links. It is **not** a 13-section approval page.
- An entity spoke is the **jurisdiction/constraint** page: portal rules, plot-governs-authority logic, parallel vs sequential tracks, document/drawing pack, closeout/deposit rules. It links to approval pages; it does not re-explain "how to file a DM building permit" in full.
- The 69 approval pages remain the **"how to do X"** canonical pages.
- True near-duplicates in the existing set are consolidated via 301 into the matching intent hub (§8).

---

## 2. Full Page Inventory (one-by-one build list)

### 2.1 Intent Hubs — P0 (5 pages)

| # | URL | Primary query focus | Schema stack |
|---|---|---|---|
| 1 | `/self-decor-approvals` | "self decor approvals Dubai", tenant self-decor NOC, deposit & restoration | WebPage + BreadcrumbList + ItemList + FAQPage + ImageObject |
| 2 | `/interior-fitout-approvals` | "interior fitout approvals Dubai", fit-out permit pipeline | WebPage + BreadcrumbList + ItemList + FAQPage + ImageObject |
| 3 | `/commercial-fitout-approvals` | "commercial fitout approvals Dubai" (office/retail/warehouse) | WebPage + BreadcrumbList + ItemList + FAQPage + ImageObject |
| 4 | `/restaurant-fitout-approvals` | "restaurant fitout approvals Dubai" (DM Food, grease trap, exhaust, fire) | WebPage + BreadcrumbList + ItemList + FAQPage + ImageObject |
| 5 | `/villa-renovation-approvals` | "villa renovation approvals Dubai" (extension, structural, demolition) | WebPage + BreadcrumbList + ItemList + FAQPage + ImageObject |

### 2.2 Authorities — index + 9 spokes (P1)

| # | URL | Topic |
|---|---|---|
| 6 | `/authorities` | index of all Dubai approval authorities |
| 7 | `/authorities/dubai-municipality` | DM jurisdiction, portals, permit/NOC/completion |
| 8 | `/authorities/dubai-civil-defense` | DCD fire & life safety, means of escape, sprinkler/smoke |
| 9 | `/authorities/dewa` | DEWA NOC, load, meter, district cooling |
| 10 | `/authorities/ded` | DET/DED trade license & use mismatch |
| 11 | `/authorities/rta` | RTA right-of-way, access, signage NOC |
| 12 | `/authorities/dm-food-control` | DM Food Control / Foodwatch, F&B fit-out |
| 13 | `/authorities/al-safat` | DM Al Sa'fat green building rating |
| 14 | `/authorities/rera-ejari` | RERA + Ejari registration |
| 15 | `/authorities/concordia` | CONCORDIA — **pending verification** (§12) |

### 2.3 Free Zones — index + 9 spokes (P1)

| # | URL | Topic |
|---|---|---|
| 16 | `/free-zones` | index of Dubai free-zone approval authorities |
| 17 | `/free-zones/dda-tecom` | DDA + TECOM group (DMC, DSC, DKP, IMPZ, Dubai Science Park) |
| 18 | `/free-zones/trakhees` | Trakhees / PCFC (ports, customs, free zones) |
| 19 | `/free-zones/jafza` | JAFZA building & fit-out permits — verify relationship with Trakhees |
| 20 | `/free-zones/dmcc` | DMCC fit-out & NOC process |
| 21 | `/free-zones/dso` | Dubai Silicon Oasis approvals |
| 22 | `/free-zones/difc-dfsa` | DIFC + DFSA fit-out & licensing |
| 23 | `/free-zones/dafza` | Dubai Airport Free Zone approvals |
| 24 | `/free-zones/dubai-south` | Dubai South (DWC) approvals |
| 25 | `/free-zones/dubai-production-city` | Dubai Production City approvals |

### 2.4 Developers — index + 4 spokes (P1)

| # | URL | Topic |
|---|---|---|
| 26 | `/developers` | index of master developers & community NOC |
| 27 | `/developers/emaar` | Emaar community NOC, design guidelines, deposit |
| 28 | `/developers/nakheel` | Nakheel developer NOC, restoration, deposit |
| 29 | `/developers/damac` | DAMAC community NOC, OA rules |
| 30 | `/developers/community-oa-noc` | generic community / owners-association NOC playbook |

### 2.5 Areas — index + 11 spokes (P1)

| # | URL | Topic |
|---|---|---|
| 31 | `/areas` | index of major Dubai district playbooks |
| 32 | `/areas/business-bay` | Business Bay — DM + developer NOC |
| 33 | `/areas/downtown-dubai` | Downtown Dubai — Emaar-led constraints |
| 34 | `/areas/difc` | DIFC — DFSA jurisdiction |
| 35 | `/areas/jlt` | JLT — DMCC/Nakheel constraints |
| 36 | `/areas/dubai-marina` | Dubai Marina — community NOC + freehold |
| 37 | `/areas/palm-jumeirah` | Palm Jumeirah — Nakheel constraints |
| 38 | `/areas/jebel-ali` | Jebel Ali — Trakhees/JAFZA + industrial |
| 39 | `/areas/dubai-silicon-oasis` | DSO — free-zone playbook |
| 40 | `/areas/dubai-south` | Dubai South — DWC playbook |
| 41 | `/areas/al-quoz` | Al Quoz — industrial DM permits |
| 42 | `/areas/dubai-design-district` | d3 — TECOM design district |

### 2.6 Tools & Proof — index + 2 tools + 2 collections (P2)

| # | URL | Type |
|---|---|---|
| 43 | `/tools-and-proof` | index |
| 44 | `/tools-and-proof/authority-noc-sequence-finder` | interactive tool |
| 45 | `/tools-and-proof/self-decor-vs-fitout-classifier` | interactive tool |
| 46 | `/tools-and-proof/case-logs` | index + 4 anonymized entries |
| 47 | `/tools-and-proof/rejection-teardowns` | index + 4 teardown entries |

**Total new pages (EN): 47** (5 hubs + 4 indexes + 33 spokes + 1 tools index + 2 tools + 2 collections with 8 child entries).

---

## 3. Content Contracts (Anti-Thin Page Contract)

### 3.1 Intent Hub page — required sections (unique copy only)

1. H1 + **Direct Answer** (40–60 words, self-contained, AI-liftable).
2. Stats strip — authority count, typical timeline, mandatory-for, document count.
3. **Definition & eligibility** (who this applies to).
4. **Comparison table** — e.g., Self-Decor vs Fit-Out on scope, permits, drawings, deposit, timeline.
5. **Authority routing matrix** — plot type → governing authority → parallel vs sequential track.
6. Sub-silo sections (one each): Authority · Free zone · Developer NOC · Area playbooks — each is a **summary + link out**, never a full re-publication.
7. **Rejection triggers** — top 5, each with the avoidance move.
8. **Document/drawing pack overview** (link to the approval page for the full table).
9. Anonymized project snapshot or a clearly-labeled verification placeholder.
10. **FAQ** (5–8, each 2–3 self-contained sentences; mirrored verbatim in `FAQPage` schema).
11. Cross-links: parent intent hub, sibling hubs, related approval/guide pages, WhatsApp CTA.
12. Sources & last-verified block (from `data/sources.json`).

### 3.2 Entity spoke — authority / free-zone / developer / area (the mandatory contract)

Every spoke MUST contain, with **unique** jurisdiction-specific copy:

1. Direct answer (40–60 words).
2. Jurisdiction & portal rules — **plot dictates authority**; parallel vs sequential tracks (table).
3. **Top rejection triggers** — means of escape, sprinkler/smoke coverage, wet-area waterproofing, trade-license vs use mismatch (as applicable).
4. Document/drawing pack required by that authority.
5. Closeout / deposit-release requirements.
6. Anonymized project snapshot **or** clearly-labeled verification placeholder.
7. Cross-links: parent entity index, sibling authority, relevant intent hub, relevant approval page, WhatsApp CTA.
8. Sources & last-verified block.

Area spokes additionally tie the district to its **governing authority + developer + free-zone vs mainland** constraint and the typical project types seen there.

### 3.3 Editorial voice (zero AI footprint)

- Write like a senior Dubai approvals engineer: direct, matter-of-fact, varied sentence cadence.
- Forbidden words/phrases: "game-changer", "seamless", "delve", "unlock", "best-in-class", "unmatched", "cutting-edge".
- Every ~150–200 words includes one concrete, quotable fact (number, rule, timeline, document count).
- Define every acronym on first use; use full name + abbreviation consistently.

---

## 4. Metadata & JSON-LD System

### 4.1 Metadata rules (per route)

- `<title>`: 50–60 chars, front-loaded entity + scope + "Dubai". Never template-swapped. Examples:
  - `Self-Decor Approvals Dubai | Permit & NOC | Wasleen` (49)
  - `Interior Fit-Out Approvals Dubai | DM DCD DEWA | Wasleen` (52)
  - `Dubai Municipality Approval Rules | DM Portal | Wasleen` (51)
- `<meta name="description">`: 140–158 chars, outcome + authority/constraint + CTA, one concrete number.
- `og:title`/`og:description` match; `og:image` per hub (generated media); canonical self-referencing.

### 4.2 JSON-LD stacks (append new builders to [`src/lib/schema.ts`](src/lib/schema.ts:1))

| Page type | Schema stack |
|---|---|
| Intent hub | `WebPage` + `BreadcrumbList` + `ItemList` (sub-silos) + `FAQPage` + `ProfessionalService` (provider → `#organization`) + `ImageObject` |
| Authority / free-zone / developer / area spoke | `WebPage` + `BreadcrumbList` + `FAQPage` + `HowTo` (where accurate) + `ImageObject` |
| Tools index / collections | `WebPage` + `BreadcrumbList` + `ItemList` |
| Interactive tools | `WebPage` + `BreadcrumbList` + `WebApplication` |
| Case logs / rejection teardowns | `Article` + `BreadcrumbList` + `ImageObject` |
| Any page with a video | `VideoObject` (contentUrl, thumbnailUrl, uploadDate, description, caption/transcript) |

All nodes reference the existing `#organization` / `#website` `@id` graph; NAP stays byte-for-byte from [`constants.ts`](src/lib/constants.ts:15). No fabricated reviews/ratings/awards.

---

## 5. Technical SEO, GEO & AEO

1. **Canonicals** self-referencing on every new page (hreflang omitted until the Arabic phase).
2. **Sitemap** — append the 47 new EN URLs to [`sitemap.ts`](src/app/sitemap.ts:81) (same `pushPair` pattern, AR pair deferred).
3. **GEO** — append formatters for `intent-hub`, `entity-spoke`, and `tool` page types to [`lib/geo.ts`](src/lib/geo.ts:1) so [`llms.txt`](src/app/llms.txt/route.ts:1) and [`llms-full.txt`](src/app/llms-full.txt/route.ts:1) include them.
4. **Robots** — [`robots.ts`](src/app/robots.ts:35) already allows search + AI citation bots and locks training bots to `llms.txt`; no change required, verify the new URLs are crawlable.
5. **CWV** — reuse existing `next/image` + `next/font` + idle-loaded analytics; explicit width/height on all media; lazy-load below-fold; no render-blocking additions.
6. **Semantic HTML** — `<main>`, `<section>`, `<article>`, `<nav aria-label>` breadcrumb `ol`; one H1; valid H1→H2→H3 hierarchy.
7. **Answer-first** — the 40–60 word direct answer sits immediately under the H1 and under each major H2.
8. **Internal linking** — new pages link down into approvals/guides; descriptive anchor text only. Existing pages are **not** edited.

---

## 6. Source Registry & Fact-Sheet Extension

### 6.1 Source registry — new file [`src/data/sources.json`](src/data/sources.json)

JSON array with schema:

```json
{
  "id": "dm-building-permit-portal",
  "authority": "Dubai Municipality",
  "title": "Dubai Municipality Building Permits Service",
  "url": "https://www.dm.gov.ae",
  "type": "portal",
  "verifiedDate": null,
  "verifiedBy": null,
  "appliesTo": ["/authorities/dubai-municipality", "/self-decor-approvals"]
}
```

A new helper [`src/lib/sources.ts`](src/lib/sources.ts) resolves `appliesTo` references so every spoke renders a "Sources & verification" block with `null` dates shown as **"pending verification"**. This is the anti-hallucination mechanism: no claim ships without a source id.

### 6.2 New fact-sheet stubs (`lastVerified: "pending"`) to add

DM (exists), DCD (exists), DEWA (exists), DDA (exists), DED (exists), RERA (exists), RTA (exists), Police (exists), DHA (exists), DTCM (exists), Law 3/2026 (exists).

**New:** `concordia`, `trakhees`, `jafza`, `dmcc`, `dso`, `difc-dfsa`, `dafza`, `dubai-south`, `dubai-production-city`, `emaar`, `nakheel`, `damac`, `community-oa`, `al-safat`, `food-control`.

---

## 7. Autonomous Media & Motion-Graphics Pipeline

### 7.1 Images (SVG → PNG/WebP) — built locally, no stock

- Hand-authored SVG templates in `scripts/media/templates/` (technical workflow diagrams, authority-routing matrices, NOC sequence charts, sanitized CAD/checklist art).
- Generator [`scripts/media/generate-images.mjs`](scripts/media/generate-images.mjs) renders each SVG through [`sharp`](package.json:34) (already a devDependency) to WebP + PNG at mobile/desktop sizes.
- Naming: kebab-case, keyword-descriptive — e.g. `dcd-fire-life-safety-parallel-track-dubai.webp`.
- Registered in the existing image registry [`src/data/images.ts`](src/data/images.ts:1) with `alt`, `caption`, `topicTags`, aspect ratio.
- Placement: one priority hero per hub/spoke + one mid-body matrix image; `next/image`, explicit dimensions, `loading="lazy"` below fold, descriptive `alt`, `<figcaption>`.

### 7.2 Motion graphics (WebM + poster) — built locally, no stock

- Animation authored as a self-contained HTML/CSS/SVG + canvas sequence, rendered headless with [`puppeteer-core`](package.json:33) (already a devDependency).
- Capture via `MediaRecorder` in headless Chrome → **WebM/VP9** (no new binary dependency); poster frame captured as WebP from the same canvas.
- **MP4/H.264 optional** — requires `ffmpeg` on the build machine; if absent, ship WebM + poster only (modern browsers play WebM; `<video poster>` provides the fallback frame).
- Deliverables: short explainer/rejection-teardown clips with **poster frames, captions, transcript/chapters** and `VideoObject` schema on the host page.
- Filenames: kebab-case — e.g. `self-decor-vs-fitout-classifier-dubai.webm`, `dcd-rejection-means-of-escape-dubai.webm`.

### 7.3 Media SEO requirements

Descriptive kebab-case filenames · exact width/height · lazy/priority rules · grounded `alt` · captions · transcripts/chapters for video · `ImageObject`/`VideoObject` schema.

---

## 8. Redirect Map (301) — the only existing-URL changes

These fold true near-duplicates into the new intent hubs. **Final targets require human sign-off in Phase 6 before implementation.**

| Source (301) | Target |
|---|---|
| `/approvals/interior-works-approval` | `/interior-fitout-approvals` |
| `/approvals/commercial-approval` | `/commercial-fitout-approvals` |
| `/approvals/residential-approval` | `/villa-renovation-approvals` |
| `/approvals/project-approval` | `/interior-fitout-approvals` |

Implementation: `redirects()` in [`next.config.ts`](next.config.ts:1) (additive). AR counterparts are handled in the Arabic phase. The corresponding slugs are removed from the sitemap loop for new builds; existing `relatedSlugs` references are left untouched (they resolve via 301) unless a clean-up pass is explicitly approved.

---

## 9. Files to ADD vs MODIFY (append-only) vs NEVER TOUCH

### 9.1 ADD (new files)
- `src/data/intent-hubs.ts` · `src/data/authorities.ts` · `src/data/free-zones.ts` · `src/data/developers.ts` · `src/data/areas.ts` · `src/data/tools-and-proof.ts`
- `src/data/sources.json` · `src/lib/sources.ts`
- `src/data/fact-sheets/*` (15 new stubs)
- `src/app/{self-decor-approvals, interior-fitout-approvals, commercial-fitout-approvals, restaurant-fitout-approvals, villa-renovation-approvals}/page.tsx`
- `src/app/authorities/page.tsx` + `[slug]/page.tsx` · `src/app/free-zones/...` · `src/app/developers/...` · `src/app/areas/...` · `src/app/tools-and-proof/...`
- `src/components/hubs/*` (IntentHubPage, EntitySpokePage, HubHero, RoutingMatrix, SubSiloSection, SourceReferenceBlock, ToolCard, ComparisonTable)
- `src/components/tools/*` (SequenceFinder, ScopeClassifier)
- `scripts/media/*` + `public/images/*` + `public/videos/*`

### 9.2 MODIFY (append-only — no existing behavior changed)
- `src/types/index.ts` — append new interfaces/enums at end.
- `src/lib/schema.ts` — append new schema builders.
- `src/lib/constants.ts` — append `HUB_SLUGS` entries + hub constants.
- `src/lib/geo.ts` — append new formatter registrations.
- `src/app/sitemap.ts` — append new URL entries.
- `next.config.ts` — append `redirects()` only.

### 9.3 NEVER TOUCH
- `src/components/logo/WasleenIcon.tsx`, `WasleenLogo.tsx` (locked)
- `/public/favicon.*`, `/public/manifest.json` (locked)
- `src/data/approvals.ts`, `guides.ts`, `services.ts` (existing content untouched)
- `src/app/approvals/*`, `guides/*`, `services/*`, `blog/*`, `case-studies/*`, `about-us`, `contact-us`, `free-quote`, `license`, `privacy-policy`, `ar/*`
- `src/lib/schema.ts` existing functions (only additions)
- Header/Footer/MegaMenu/MobileNav — **nav link additions are deferred** and only after explicit approval; otherwise untouched.

---

## 10. Build Sequence (one by one)

**Phase 0 — Safety rail & foundation**
1. Approve this plan.
2. Add `src/data/sources.json` + `src/lib/sources.ts` helper.
3. Append new types to `src/types/index.ts`.
4. Add 15 pending fact-sheet stubs.
5. Append schema builders to `src/lib/schema.ts`.
6. Append `HUB_SLUGS` + constants.
7. Build shared hub/spoke components + tool components.

**Phase 1 — Intent hubs (P0), one at a time**
8–12. `/self-decor-approvals` → `/interior-fitout-approvals` → `/commercial-fitout-approvals` → `/restaurant-fitout-approvals` → `/villa-renovation-approvals`.

**Phase 2 — Entity indexes + spokes (P1), one at a time**
13–25. `/authorities` index then 9 authority spokes (DM, DCD, DEWA, DED, RTA, DM Food, Al Sa'fat, RERA/Ejari, CONCORDIA).
26–34. `/free-zones` index then 9 free-zone spokes.
35–38. `/developers` index then 4 developer spokes.
39–49. `/areas` index then 11 area spokes.

**Phase 3 — Tools & proof (P2), one at a time**
50. `/tools-and-proof` index.
51. Authority/NOC Sequence Finder (driven by [`dependency-graph.ts`](src/data/dependency-graph.ts:22)).
52. Self-Decor vs Fit-Out Classifier.
53. Case logs (index + 4 entries).
54. Rejection teardowns (index + 4 entries).

**Phase 4 — Media generation**
55. Image templates + generator script → render + register assets.
56. Video pipeline → WebM + posters (MP4 optional) + `VideoObject`.

**Phase 5 — Technical SEO / GEO / AEO wiring**
57. Append sitemap entries.
58. Append `geo.ts` formatters + regenerate `llms.txt`/`llms-full.txt`.
59. Canonical + breadcrumb + metadata verification across all new pages.

**Phase 6 — Redirects & consolidation**
60. Final redirect-map sign-off.
61. Add `redirects()` to `next.config.ts`; remove redirected slugs from sitemap loop.

**Phase 7 — Final QA**
62. `npm run build` + lint clean.
63. JSON-LD validation (Rich Results Test pattern).
64. Lighthouse (mobile + desktop).
65. Redirect tests (all 301 targets resolve 200).
66. Unverified-items report + GSC/Bing next steps.

---

## 11. QA & Verification Gates

Before each phase closes:
- [ ] `npm run build` completes with no errors or new warnings.
- [ ] No existing page/route behavior changed (diff is additive).
- [ ] Every new page: unique title (50–60), unique description (140–158), one H1, valid hierarchy, self-referencing canonical, `BreadcrumbList`.
- [ ] FAQ/HowTo schema text matches visible text verbatim.
- [ ] Every concrete number traced to a fact-sheet or flagged `needs-review`.
- [ ] Every page has a Sources & verification block (from `data/sources.json`).
- [ ] Descriptive alt text + explicit dimensions on all media.

---

## 12. Unverified Items Requiring Human Sign-Off

1. **CONCORDIA** — confirm what this entity refers to (authority vs platform) before publishing `/authorities/concordia`.
2. **JAFZA vs Trakhees** — confirm the correct jurisdiction split for `/free-zones/jafza` and `/free-zones/trakhees`.
3. **Redirect final targets** (§8) — confirm the 4 consolidation targets.
4. **Fee/timeline figures** — all new fact-sheets are `pending`; human verification gates any page from `needs-review` to `auto`.
5. **Anonymized case logs** — confirm the 4 case entries and 4 teardown entries are sanitized and publishable.

---

## 13. Arabic Phase (deferred) & Post-Launch

- Arabic (`/ar/*`) is built **after** this plan is fully implemented, verified, and live. A separate plan will mirror the 47 EN pages with contextual Gulf-Arabic copy, parity scripts, and hreflang `en` ↔ `ar` + `x-default`.
- Post-launch: submit the sitemap in Google Search Console and Bing Webmaster Tools, enable generative-AI snippet eligibility notes, monitor Core Web Vitals and AI-search citations, and review which queries surface the new hubs.
