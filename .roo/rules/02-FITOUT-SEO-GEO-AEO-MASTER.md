# FITOUT SEO / GEO / AEO MASTER — All Pages, EN + AR
# Location: .roo/rules/02-FITOUT-SEO-GEO-AEO-MASTER.md
# Applies to: ALL 200 EN pages + 200 AR pages
# Must be loaded after 01-FITOUT-DESIGN-TOKEN-SYSTEM.md

**Primary Goal:** Rank #1 on Google organic + Local Pack, and dominate AI search engines (Google AI Overviews, ChatGPT Search, Perplexity, Bing Copilot) — in English AND Arabic.

---

## 1. META TAG STANDARDS

### Meta Title Rules
| Rule | Specification |
|---|---|
| Character limit | 50–60 characters. NEVER exceed 60. |
| Keyword placement | Primary keyword at the EXACT beginning |
| Uniqueness | 100% unique per URL, per language |
| Brand suffix | End with `\| [Brand]` |
| Arabic titles | Written natively — Arabic keyword first, brand in Arabic; not a translation of the EN title |

### Meta Description Rules
| Rule | Specification |
|---|---|
| Character limit | 140–160 characters (critical content within first 120 for mobile) |
| Must include | One concrete number (timeline, cost range, document count) |
| Ends with | Clear CTA ("Contact us today", "Get a free quote") |
| Arabic | Native fus'a with Khaleeji search vocabulary; same facts, localized presentation |

### Open Graph / Twitter
- `og:title`/`og:description` match meta; `og:image` 1200×630 localized per language; `og:locale` `en_US` + `ar_AE` alternates; `twitter:card` = `summary_large_image`.

---

## 2. AI SEARCH OPTIMIZATION (AEO / GEO / AIO)

### Google AI Overviews + Bing Copilot — every service/works page MUST have:
1. **Direct Answer Block (first section):** self-contained 2–3 sentence answer stating what it is, who requires it, and turnaround — meaningful with ZERO surrounding context (it will be lifted verbatim).
2. **Stats Strip:** four numbered facts (authority, timeline, mandatory-for, document count). Numbers are the #1 most-quoted content type by AI engines.
3. **Two structured tables:** documents/requirements and timeline/cost — each with a disclaimer row.
4. **FAQ block:** 5–8 questions, 2–3 self-contained sentences each, mirrored word-for-word in `FAQPage` schema (in the page's language).

### ChatGPT Search / Perplexity
1. One concrete quotable fact every 150–200 words.
2. `<table>` for pricing/timelines/steps; `<ul>`/`<ol>` for lists.
3. Entity-first: define the service/acronym in the first paragraph; use full name + abbreviation consistently; link to official portals (DM, DDA, DSO, DCD, DHA).
4. Comparison content states the distinction plainly and early.

### Arabic AI search
- Same structures, natively written. Target Arabic query vocabulary researched separately (e.g., تراخيص التشطيب في دبي، تجديد شقق دبي، نجارة خشبية دبي) — never translated keywords.

---

## 3. ON-PAGE SEO RULES

### Heading hierarchy (NON-NEGOTIABLE)
```
H1 (exactly 1, = primary keyword or question)
 └── H2 (sections)
      └── H3 (subsections)
```
- Never skip levels. Every heading contains keywords naturally.

### Content contracts (per page type)
| Page type | Contract |
|---|---|
| Approval spoke | 13 sections per mega plan §5.1 (direct answer → CTA) |
| Works / commercial spoke | 11 sections per mega plan §5.2 |
| Guide | H1 = question · 40–60 word direct answer · detail · links up |
| Area / Works×Area | jurisdiction · project types · unique intro · pricing band · links |
| Project | scope table · before/after · timeline · approval path · testimonial (real) |

### Internal linking
- Every spoke links to: its hub, 3–5 sibling spokes, 2–4 guides. Every guide links UP to its parent spoke + hub. Hubs link down to all children. Full anchor-sentence system in 04-FITOUT-SLUGS-CATEGORIES-INTERNAL-LINKING.md.

### Editorial voice (zero AI footprint)
- Write like a senior Dubai fitout engineer: direct, matter-of-fact, varied cadence.
- Forbidden words: "game-changer", "seamless", "unmatched", "cutting-edge", "elevate", "unlock", "delve".
- Define every acronym on first use.
- No fabricated statistics, reviews, or awards — ever.

### Freshness
- Visible `last updated` date on every page; `dateModified` matches. Update only on genuine content changes.

---

## 4. E-E-A-T SIGNALS

- **Experience:** real anonymized case studies with photos; specific rejection/defect reasons; operational process depth.
- **Expertise:** reviewer credit line (`Reviewed by [Name], [credential]`); trade license number; team credentials on About Us.
- **Authoritativeness:** tight topical clusters via internal links; outbound links to official government portals only (never competitors).
- **Trustworthiness:** disclaimer under every fee/timeline table; transparent indicative pricing; NAP consistency; bilingual parity (a strong local trust signal in the UAE).
