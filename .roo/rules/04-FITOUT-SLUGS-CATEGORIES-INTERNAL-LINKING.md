# FITOUT SLUGS, CATEGORIES & INTERNAL LINKING SYSTEM
# Location: .roo/rules/04-FITOUT-SLUGS-CATEGORIES-INTERNAL-LINKING.md
# Applies to: ALL 400 URLs (200 EN + 200 AR), ALL pages, nav, footers, CTAs
# Must be loaded after 03-FITOUT-TECHNICAL-SEO-SCHEMA.md

---

## 1. SLUG SYSTEM

### Rules (non-negotiable)
| Rule | Specification |
|---|---|
| Format | Lowercase, hyphen-separated, no underscores, no trailing slashes |
| Keyword-first | Primary keyword at the start: `dm-fitout-approval` not `approval-dm-fitout` |
| Length | 2–5 words max; never pad with stop words (a, the, in, of) unless needed for meaning |
| No dates | Year goes in titles/content, never in slugs (`fitout-approval-cost-dubai` not `...-2026`) |
| Stability | A slug is forever. Never rename after publish; if forced, add a 301 via `next.config` redirects |
| Arabic slugs | Arabic-script, natural keyword order (e.g., `موافقة-تشطيب-بلدية-دبي`); 1:1 mirror of the EN page via stable `id` parity |
| Uniqueness | Every slug unique across the whole site AND unique between languages |

### Canonical slug map (core types)
| Type | Pattern | Examples |
|---|---|---|
| Approval spoke | `/fitout-approvals/{authority}-{service}` | `dm-fitout-approval`, `dda-fitout-approval`, `dso-fitout-approval`, `self-decor-approval`, `internal-modification-approval`, `maintenance-approval` |
| Works spoke | `/fitout-works/{work}` | `joinery-works`, `office-renovation`, `apartment-renovation`, `villa-renovation` |
| Commercial spoke | `/fitout-works/{type}-fitout` | `shop-fitout`, `restaurant-fitout`, `clinic-fitout`, `salon-fitout`, `warehouse-fitout`, `office-fitout` |
| Guide | `/guides/{question-as-slug}` | `fitout-approval-cost-dubai`, `apartment-renovation-rules-dubai` |
| Area | `/areas/{area}` | `business-bay`, `jlt`, `dubai-marina` |
| Works×Area | `/{work}/{area}` | `/office-renovation/business-bay` |
| Project | `/projects/{work}-{area}` | `office-fitout-business-bay` |

---

## 2. CATEGORY TAXONOMY

```mermaid
flowchart TD
    ROOT[Website] --> APP[Fitout Approvals]
    ROOT --> WORKS[Fitout Works]
    ROOT --> KNOW[Knowledge Base]
    APP --> APP1[Authority approvals - DM DDA DSO]
    APP --> APP2[Permit types - self decor internal modification maintenance]
    WORKS --> W1[Residential - apartment villa renovation]
    WORKS --> W2[Commercial - office shop restaurant clinic salon warehouse]
    WORKS --> W3[Joinery and carpentry]
    KNOW --> G1[Approvals guides]
    KNOW --> G2[Cost guides]
    KNOW --> G3[Rules and regulations guides]
    KNOW --> G4[Area and segment guides]
```

- Categories drive: mega menu columns, hub page sections, footer link groups, breadcrumb middle levels, and schema `category` fields.
- Every page belongs to exactly ONE primary category; cross-category relation is expressed via internal links, not multiple parents.

---

## 3. INTELLIGENT INTERNAL LINKING SYSTEM

### 3.1 Linking rules (who links to whom)
| From | To | Count |
|---|---|---|
| Approval spoke | Its hub, 3–5 sibling approval spokes, 2–4 guides, 1–2 related works pages | 6–11 |
| Works spoke | Its hub, 2–3 sibling works pages, 2–4 guides, 1–2 related approval spokes (the approval needed for this work) | 6–10 |
| Guide | UP to parent spoke + hub, 2–3 sibling guides | 4–6 |
| Hub | DOWN to all children + 2–3 sibling hubs | all |
| Area page | Works spokes relevant to the area, 2–3 guides, related projects | 5–8 |
| Project | Its works spoke, its approval path page, its area page | 3–5 |

- Bidirectional by design: if page A links to B in a "related" block, B's data file includes A in its `relatedSlugs` (parity checked in CI).
- Max 100 links per page (incl. nav/footer). No orphan pages — CI check: every page must have ≥1 internal link pointing to it.

### 3.2 ANCHOR SENTENCE SYSTEM (the intelligent part)

Related links are NEVER a bare list of titles. Each related link is rendered as a **natural anchoring sentence** — a helpful one-line context that contains the link with descriptive anchor text. The sentence is stored per relationship in the data layer (`relatedLinks: { slug, anchor, sentenceEn, sentenceAr }`).

**Anchor sentence rules:**
1. Anchor text = descriptive keyword phrase (4–7 words), never "click here", "learn more", "read more", never the bare page title.
2. The sentence adds information the anchor can't hold: *when it applies, who it's for, or what the reader gains*.
3. One link per sentence. Sentence reads naturally if the link were removed.
4. Arabic sentences are written natively — not translated from the EN sentence.
5. Vary anchors across the site: the same target page gets different anchor text from different source pages (3+ variants tracked in the data layer).

**Anchor sentence templates (EN examples):**

| Relationship | Template | Example |
|---|---|---|
| Approval → Works | "If you are planning {work}, our {anchor} service covers the full execution." | "If you are planning an office upgrade, our [office renovation in Dubai](/fitout-works/office-renovation) service covers the full execution." |
| Works → Approval | "Every {work} project in Dubai needs {anchor} before work starts on site." | "Every office project in Dubai needs [DDA fitout approval](/fitout-approvals/dda-fitout-approval) before work starts on site." |
| Spoke → Guide | "For a full breakdown of {topic}, see our guide to {anchor}." | "For a full breakdown of fees, see our guide to [fitout approval costs in Dubai](/guides/fitout-approval-cost-dubai)." |
| Guide → Spoke (up) | "This guide is part of our {anchor} hub." | "This guide is part of our [interior fitout approvals](/fitout-approvals) hub." |
| Area → Works | "We deliver {anchor} across {area}, including {specific note}." | "We deliver [apartment renovation in Dubai Marina](/apartment-renovation/dubai-marina) across the Marina, including Emaar community NOC handling." |
| Project → Spoke | "This project used our {anchor} process from survey to handover." | "This project used our [villa renovation](/fitout-works/villa-renovation) process from survey to handover." |

**Arabic anchor sentence examples (native):**
- "إذا كنت تخطط لتجديد مكتبك، فإن خدمة [تجديد المكاتب في دبي](/ar/تجديد-المكاتب-دبي) لدينا تغطي التنفيذ الكامل."
- "يحتاج كل مشروع تشطيب في دبي إلى [موافقة تشطيب دائرة دبي العقارية](/ar/موافقة-تشطيب-دائرة-دبي-العقارية) قبل البدء في الموقع."

### 3.3 Rendering rules
- Related-link blocks use `<nav aria-label="Related topics">` or `<section>` with a heading (H2/H3) and `<ul>` of anchor sentences.
- Links are real server-rendered `<a href>` — no JS-only navigation.
- The anchor-sentence relationship data lives in `src/data/related-links.ts` (EN + AR), validated by `scripts/validate-internal-links.js` in CI (no dead links, no duplicate anchors for the same target from one page, no orphan pages).
