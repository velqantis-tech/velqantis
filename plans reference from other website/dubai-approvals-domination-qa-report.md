# Dubai Approvals Domination Layer — Final QA Report

**Build status:** `npm run build` passes — 528 static pages, lint + typecheck clean.
**Date:** 2026-12-21
**Scope:** Phases 0–7 of [`dubai-approvals-search-aeo-geo-domination-mega-plan.md`](dubai-approvals-search-aeo-geo-domination-mega-plan.md)

---

## 1. Routes created (EN, 55 URLs)

### Intent hubs (5)
- `/self-decor-approvals`
- `/interior-fitout-approvals`
- `/commercial-fitout-approvals`
- `/restaurant-fitout-approvals`
- `/villa-renovation-approvals`

### Entity indexes + spokes (37)
- `/authorities` + 9 spokes: dubai-municipality, dubai-civil-defense, dewa, ded, rta, dm-food-control, al-safat, rera-ejari, concordia
- `/free-zones` + 9 spokes: dda-tecom, trakhees, jafza, dmcc, dso, difc-dfsa, dafza, dubai-south, dubai-production-city
- `/developers` + 4 spokes: emaar, nakheel, damac, community-oa-noc
- `/areas` + 11 spokes: business-bay, downtown-dubai, difc, jlt, dubai-marina, palm-jumeirah, jebel-ali, dubai-silicon-oasis, dubai-south, al-quoz, dubai-design-district

### Tools & proof (13)
- `/tools-and-proof` (index)
- `/tools-and-proof/authority-noc-sequence-finder`
- `/tools-and-proof/self-decor-vs-fitout-classifier`
- `/tools-and-proof/case-logs` + 4 entries
- `/tools-and-proof/rejection-teardowns` + 4 entries

---

## 2. Files added vs modified

### ADDED (new)
- `src/data/intent-hubs.ts`, `authorities.ts`, `free-zones.ts`, `developers.ts`, `areas.ts`, `tools-and-proof.ts`
- `src/data/sources.json`, `src/lib/sources.ts`, `src/lib/geo-domination.ts`
- `src/data/fact-sheets/pending-stubs.ts` (15 pending stubs)
- `src/components/hubs/` (HubSections, IntentHubPage, EntitySpokePage)
- `src/components/tools/` (AuthoritySequenceFinder, ScopeClassifier, ProofBody)
- `src/app/{5 intent hubs}/page.tsx`, `src/app/{authorities,free-zones,developers,areas}/…`, `src/app/tools-and-proof/…`
- `scripts/media/` (generate-images.mjs, generate-videos.mjs, 4 templates)
- `public/images/` (12 generated diagrams)

### MODIFIED (append-only — no existing behavior changed)
- `src/types/index.ts` — appended interfaces/enums only.
- `src/lib/schema.ts` — appended schema builders only.
- `src/lib/constants.ts` — appended `DOMINATION_HUBS` + labels + `INTENT_HUB_SLUGS`.
- `src/lib/sources.ts` — added `getSourcesByIds` helper.
- `src/app/sitemap.ts` — appended domination entries + skipped 4 redirected slugs.
- `src/app/llms.txt/route.ts`, `llms-full.txt/route.ts` — appended domination sections.
- `next.config.ts` — appended `redirects()` only.

### NEVER TOUCHED
Logo components, favicon/manifest, `approvals.ts` / `guides.ts` / `services.ts` content, all existing routes (`/approvals/*`, `/guides/*`, `/services/*`, `/blog/*`, `/case-studies/*`, `/about-us`, `/contact-us`, `/ar/*`), Header/Footer nav.

---

## 3. Redirects implemented (301-equivalent, `permanent: true`)

| Source | Destination |
|---|---|
| `/approvals/interior-works-approval` | `/interior-fitout-approvals` |
| `/approvals/commercial-approval` | `/commercial-fitout-approvals` |
| `/approvals/residential-approval` | `/villa-renovation-approvals` |
| `/approvals/project-approval` | `/interior-fitout-approvals` |

These four slugs were also excluded from `sitemap.xml`. Arabic counterparts are deferred to the Arabic phase.

---

## 4. Unverified items requiring human sign-off

1. **CONCORDIA** — confirm what this entity refers to (authority vs platform) before publishing `/authorities/concordia` specifics.
2. **JAFZA vs Trakhees** — confirm the jurisdiction split for `/free-zones/jafza` and `/free-zones/trakhees`.
3. **Portal URLs** — all `sources.json` entries are `verifiedDate: null`. Verify each URL and flip `verifiedDate`/`verifiedBy` after checking the official portals.
4. **Fee/timeline figures** — the 15 new fact-sheet stubs are `pending` with empty arrays. Human verification gates any page from `needs-review` to `auto`.
5. **Case logs & rejection teardowns** — sanitized narratives authored for E-E-A-T; confirm they are publishable as-is before treating as verified.
6. **Redirect targets** — the four consolidation targets are implemented; confirm the mapping is correct before a production deploy.

Pages with unverified sources render a visible **"Last verified: pending review"** badge and a "pending verification" source block — nothing is presented as verified.

---

## 5. Media pipeline status

- **Images:** generated (12 files) from 3 SVG templates via `sharp`; registered in `src/data/images.ts` with alt/caption/topicTags/dimensions.
- **Motion graphics:** pipeline ready at `scripts/media/generate-videos.mjs`. Requires a Chrome executable (`CHROME_PATH`); produces WebM (Chrome-native VP9) + poster WebP. MP4 requires `ffmpeg` on PATH (optional; modern browsers play WebM).
- Run: `node scripts/media/generate-images.mjs` and `node scripts/media/generate-videos.mjs`.

---

## 6. Indexing / GSC / Bing next steps

1. Deploy to production and re-run `npm run build` on the deploy target.
2. Submit `https://www.dubaiapprovalconsultants.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
3. Verify the 4 redirects resolve to 200 (curl or browser).
4. Validate a sample intent-hub and spoke page in the Rich Results Test (FAQPage/Breadcrumb/ItemList).
5. Confirm `llms.txt` and `llms-full.txt` include the new "Intent Hub Playbooks", "Authorities", "Free Zones", "Developers", "Areas" and "Tools & Proof" sections.
6. After human sign-off of §4, flip the relevant fact sheets and source records from `pending` to verified, which promotes pages from `needs-review` to `auto`.

---

## 7. Arabic phase (deferred — not started)

A separate plan will mirror these 55 EN URLs under `/ar/*` with contextual Gulf-Arabic copy, parity scripts, and `en` ↔ `ar` + `x-default` hreflang.
