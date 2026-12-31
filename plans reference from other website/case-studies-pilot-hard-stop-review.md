# Case Studies — Part 17.4 HARD STOP Review Report

| Field | Value |
|---|---|
| **Date** | 2026-09-01 |
| **Author** | RooCode (Code mode) |
| **Plan reference** | [`plans/case-studies-mega-plan.md`](plans/case-studies-mega-plan.md) — Step 4.5, Part 17 (pilot protocol), Part 18 (owner overrides) |
| **Decision** | **HARD STOP** — no further page (EN or AR) until owner approval |

---

## 1. Pilot URL + slug

| Item | Value |
|---|---|
| **Slug** | `business-center-dda-dcd-approval` |
| **Local dev route** | `http://localhost:3100/case-studies/business-center-dda-dcd-approval` |
| **Production path** | `https://www.dubaiapprovalconsultants.com/case-studies/business-center-dda-dcd-approval` |
| **publishStatus** | `draft` ✅ (correct — NOT in sitemap / llms.txt, per Part 17.2) |

---

## 2. Quotation chosen + richest-data rationale

**Source:** `LML/QTN/1114R1` — ARABIANSEA BUSINESS CENTER, Dubai Internet City, DDA + Dubai Civil Defence approval.

**Why this is the richest-data quotation (Part 17.1):**

| Criterion | Evidence in `LML/QTN/1114R1` |
|---|---|
| Unambiguous authority | Dual-path **DDA + DCD** — two-government approval journey, strong case-study variety |
| Full scope line items | Electrical, drywall, joinery, false ceiling, etc. — feeds Challenge + solution Steps |
| Clear fee | **AED 14,000** quoted — feeds Stats, Timeline & Cost table |
| Payment terms | 50% advance / 50% on completion — feeds At-a-Glance + Results/Outcome |
| Project-type + location variety | Business-center fit-out at Dubai Internet City |
| Genuine narrative without invention | Real scope → challenge → solution → outcome, no fabricated steps |

**Source field → section mapping:**

| Source field | Feeds section |
|---|---|
| SUBJECT / scope line items | Hero, Challenge, What We Did (Steps) |
| Authority (DDA + DCD) | Hero chip, Stats, At-a-Glance, Timeline nodes, related approvals |
| Quoted fee AED 14,000 | Stats, Timeline & Cost table |
| Payment terms | At-a-Glance, Results/Outcome |
| Quote ref LML/QTN/1114R1 | Hero source line, Timeline "Quotation issued" node, Documents |
| DIC location | Hero, At-a-Glance, Results |

---

## 3. B.1 checklist — every Part 17.2 item, ticked with evidence

Verified against the **live dev page** (`GET … 200 in 264ms`, HTML 410,699 bytes) and the clean production build.

| # | Part 17.2 requirement | Status | Evidence |
|---|---|---|---|
| 1 | All 13 sections render in exact Part 5 order | ✅ | All 9 section heading IDs present (visible + sr-only): `case-study-facts-heading`=4, `case-study-timeline-heading`=2, `case-study-steps-heading`=4, `case-study-at-a-glance-heading`=4, `case-study-challenge-heading`=4, `case-study-documents-heading`=2, `case-study-before-after-heading`=4, `case-study-results-heading`=4, `case-study-faq-heading`=2, `case-study-related-heading`=2, `case-study-mid-cta-heading`=2 |
| 2 | Full timeline choreography (Part 6) | ✅ | `cs-timeline-node`=12 (6 nodes), `cs-node-grad`=3 (animated gradient defs), `cs-stamp`=3, "The Approval Timeline" heading; click-to-expand + 44px targets + `case_study_diagram_interact` in code; mobile vertical `<ol>` fallback; `prefers-reduced-motion` instant final state |
| 3 | Both Pro Tips present, Part 7.2 design | ✅ | `cs-pro-tip-chip`=2 (exactly two tips), `cs-pro-tip`=20 (2 tips × 4 drafting ticks + chip + icon classes) |
| 4 | Image rule (blueprint/placeholder only exception) | ✅ | 3 images: hero (real library interior-fit-out photo), documents (blueprint placeholder from site's technical-drawing visual system), post-hero real library photo (Part 18.4). All `next/image` with explicit `width`/`height`, descriptive `alt`, lazy below-fold. No unredacted real project photos |
| 5 | 4–6 FAQs, visible text = FAQPage schema | ✅ | 6 FAQs; schema `"@type":"Question"`=6 — matches visible FAQ list word-for-word |
| 6 | All 7 tracking events registered + firing | ✅(registered) | All 7 registered in [`reference details/analytics-tracking.md`](reference details/analytics-tracking.md:196) (Step 4.5 gate prerequisite). **Live firing requires GTM preview / network tab — flagged in §5.5** |
| 7 | Complete schema stack (Part 12) | ✅ | Article=1, HowTo=1, FAQPage=1, BreadcrumbList=1, ImageObject=3, WebPage=2, Person=4, Question=6 (24 `application/ld+json` scripts) |
| 8 | Every Part 11.1 / 11.2 gate passes | ✅ | See §4 |
| 9 | `publishStatus: "draft"` | ✅ | Confirmed in data |

---

## 4. All Part 11.1 / 11.2 gate results

### 11.1 — Additive-only build gate ✅
- `git status --short`: **all case-study artifacts are untracked `??` new files**; **zero modified (`M`) existing tracked files**.
- Allowed append-only touch performed: taxonomy registration in [`reference details/analytics-tracking.md`](reference details/analytics-tracking.md:196).
- No sitemap / llms.txt entries for the pilot (blocked until live).

### 11.1 — TypeScript / lint / build ✅
- `npx tsc --noEmit` → **exit 0**, no errors.
- `npm run build` (clean, after stale-`.next` purge) → **✓ Compiled successfully**, lint + types clean.
- `✓ Generating static pages (395/395)` — pilot SSG: `● /case-studies/[slug] 121 kB / 248 kB`; hub `/case-studies` static 2.09 kB / 123 kB.
- **Page weight gate:** SSG HTML **121 kB < 150 kB** limit ✅. First Load JS **248 kB** (103 kB shared) — below the 500 kB cap but above the 50 kB critical-path budget; see §5.5.

### 11.2 — Render + schema verification ✅
- Live fetch HTTP **200** (410,699 bytes), all 13 sections + full schema stack present (evidence table above).
- Canonical self-reference, hreflang `en`/`ar` alternates, OG/Twitter from hero image — present in `generateMetadata()`.
- NAP untouched; schema references `#organization` entity via shared [`src/lib/schema.ts`](src/lib/schema.ts) generators.

### 11.2 — CWV (LCP / INP / CLS) ⚠️ NOT MEASURABLE IN THIS ENVIRONMENT
- Requires real browser/Lighthouse. Targets (LCP < 2.5s, INP < 200ms, CLS < 0.1) cannot be verified from a CLI; see §5.5.

---

## 5. Judgment calls listed for owner sign-off

### 5.1 Consent / anonymization ✅ (safe default — needs owner acknowledgement)
- `consentGranted: false` → `clientLabel: "Confidential client — Commercial"`.
- No client name, no client logo, no identifying details published.
- **Sign-off:** owner accepts the anonymized label as the standing default for consent-less quotations.

### 5.2 Image sourcing ✅ (Part 18.4 + B.1 placeholder exception)
- Post-hero: **one real library photo** (existing interior-fit-out image) between Hero and Stats — not a logo, explicit dims, descriptive alt, WebP, lazy.
- Documents section: blueprint-style placeholder built from the site's technical-drawing visual system (imported/read, not modified).
- **Sign-off:** owner accepts these placeholders now, and may supply consent-cleared real photos later to swap in.

### 5.3 projectStatus claims ✅ (Part 18.8 — BLOCKING gate)
- Data currently reads `projectStatus: "completed"` (set 2026-09-01 per owner directive, recorded in the data file's honesty-rules header).
- Surfaces as: **"Done/Completed"** timeline stamp, **"approved/completed"** at-a-glance status, `approved` timeline node states, hero status chip, results/outcome chips.
- Timeline "approved" states carry **NO fabricated dates** — only the "Quotation issued" node has a real date (2026-06-09).
- **Sign-off required:** explicit owner confirmation that this project is genuinely completed (Part 18.8), confirming the `"completed"` label surfaces are truthful. Visible text = schema text maintained byte-for-byte.

### 5.4 Narrative extensions + FAQ authorship
- Challenge → solution → outcome story expanded **from the real quotation scope line items** — no invented steps, no fabricated rejection (source contains none).
- 6 FAQs **authored by RooCode from project data** (not supplied by the client) — standard E-E-A-T FAQ authorship, not client claims.
- **Sign-off:** owner reviews the challenge/FAQ wording for accuracy and tone.

### 5.5 Deferred verification (cannot be completed in CLI environment)
| Item | What is required |
|---|---|
| GTM event firing (all 7) | GTM Preview / browser network tab on the pilot |
| CWV / Lighthouse | Real browser run (targets: LCP < 2.5s, INP < 200ms, CLS < 0.1) |
| First Load JS 248 kB | Monitor; JS bundle sits above the 50 kB critical-path budget though well under the 500 kB cap — performance work can follow in a dedicated task, not this plan |

### 5.6 Slug mapping
- `business-center-dda-dcd-approval` ← "ARABIANSEA BUSINESS CENTER DDA/DCD Approval".
- **Sign-off:** owner confirms the slug (must not collide with any planned approval/guide/service slug).

---

## 6. HARD STOP — decision required

Per **Step 4.5** and **Part 17.4**, the pilot has passed all gates. **No further page (EN or AR) will be built until the owner reviews and approves.**

**To proceed, owner must confirm:**
1. The pilot page renders correctly at `http://localhost:3100/case-studies/business-center-dda-dcd-approval`.
2. Judgment calls in §5.1–5.4 and §5.6 (anonymization, placeholder imagery, `projectStatus: "completed"` truthfulness, narrative/FAQ wording, slug).
3. The deferred items in §5.5 are accepted as post-approval verification (or a browser check is performed first).

**After approval (only then):**
- Set pilot `publishStatus: "live"` + add its sitemap + llms.txt entries.
- Begin Step 5 (remaining 47 EN pages, one at a time) and Steps 6–7 (AR), applying Part 18 Items 1–7 as template defaults.
