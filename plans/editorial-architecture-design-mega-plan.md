# Editorial Architecture Design System — Mega Plan

**Project:** Interior Fitout Company Dubai (bilingual EN + AR)
**Status:** APPROVED — design direction locked 2026-12-30
**Scope:** Visual + structural + motion design system for all 200 EN + 200 AR pages
**Authority:** This plan becomes the build directive. On approval of Phase 0, its contents are propagated into `.roo/rules/07-FITOUT-EDITORIAL-DESIGN-SYSTEM.md` (new) plus amendments to `01-FITOUT-DESIGN-TOKEN-SYSTEM.md` and `06-FITOUT-MEDIA-MOTION-MASTER.md`.

---

## 0. Core Thesis

Dubai fit-out approvals (DM, DCD, DDA, Trakhees, Emaar, Nakheel) are high-stakes, architectural, and exacting. The site must feel like an **editorial architecture monograph laid on a precision drafting table** — not a SaaS landing page.

**Metaphor inventory (the only visual language allowed):**
- Drawing sheets with title blocks and sheet numbers (SH-01 … SH-10)
- Hairline gridlines (12-column spine, A–L datum rules)
- Redline markup, CAD underlays, vernier rulers, scale markers
- Registration marks, stamps, monospace technical labels
- Mounted photographic plates that unroll/curtain open

**Banned vocabulary (zero tolerance):**
- Purple/blue gradients, mesh/rainbow gradients, glowing borders
- Backdrop-blur glass cards (exception: none — the quote wizard's legacy "glassmorphism card" is restyled as a drafting sheet)
- Equal-height 3-column card rows, floating stock laptops, generic icon-trio sections
- "3 steps to approval" cliché cards
- Bouncy springs anywhere in page choreography (spring survives only inside the popup system)
- Opacity-fog fade-ins for photography — photos reveal via clip-path shutters only
- Animating `top/left/width/height` — only `transform`, `clip-path`, `opacity`

---

## 1. Structural Architecture (locks first, in grayscale)

### 1.1 The 12-Column Spine
- Persistent hairline vertical guide rules on a 12-column grid (`--rule-hairline` color, 1px, `aria-hidden`), like architectural gridlines A–L. Rendered as a fixed background layer at 0.00x (never drifts).
- Content spans are **asymmetric by design**. Default editorial spans:
  - Headline: cols 1–7 · Technical metadata: cols 10–12 · Cols 8–9 intentionally empty (breathing room)
  - Full-bleed plates: cols 1–12 · Spec sheets: cols 1–5 / 8–12 split
- Mobile (< 768px): spine collapses to 2 visible datum rules (edges only); asymmetric spans stack in source order.

### 1.2 Sheet & Title-Block System
Every major section is a **drawing sheet**:
- **Sheet index rail** (persistent, desktop): fixed side rail showing active sheet number + title (`01 / HERO`, `02 / JURISDICTIONS`, `03 / PROCESS`, `04 / DOSSIERS`) + a live scroll progress hairline. It is a real `<nav aria-label="Section index">` with server-rendered `<a href="#sheet-XX">` jump links — no JS-only navigation.
- **Title block** (per section): bottom-right (desktop) / top (mobile) block in 11–12px uppercase Roboto Mono: sheet number, section name, scale marker (e.g., `NTS`), revision (`REV A`), and `last updated` date (doubles as the SEO freshness signal).
- Sheets are separated by full-width hairline rules with registration tick marks — never by boxed cards.

### 1.3 Type Scale (monumental vs razor)
| Element | Spec | Notes |
|---|---|---|
| Display anchor words / sheet numbers | `clamp(2.5rem, 9vw, 11rem)` — EN; AR caps one step lower (`clamp(2.25rem, 8vw, 9.5rem)`) | Montserrat 700 / Noto Sans Arabic 700 |
| H1 | `text-h1` per rule 01 | exactly 1 per page |
| Technical labels | 11–12px uppercase, `tracking-[0.14em]`, Roboto Mono 500 | sheet numbers, ticker, metadata |
| Body / tables | rule 01 scale unchanged | tables use tabular-nums `font-variant-numeric: tabular-nums` |
| Arabic line boxes | `leading-[1.9]` minimum; mask containers get +15% line-box padding | prevents diacritic clipping in reveals |

### 1.4 Color = Role Tokens (grayscale first)
All structure is built and approved in grayscale role tokens. Brand palette (rule 01 proposed emerald/brass) binds at skinning time — one file change.

| Role token | Grayscale value (build phase) | Binds to (skin phase) |
|---|---|---|
| `--surface-base` | `#FAFAF8` | `light-bg` / `white` |
| `--surface-card` | `#F0EFEB` | `card-bg` |
| `--ink-primary` | `#141414` | `brand-black` |
| `--ink-heading` | `#141414` | `heading-text` / `brand-primary` |
| `--ink-body` | `#2B2E33` | `body-text` |
| `--rule-hairline` | `#D8D6D0` | `border-light` |
| `--accent-primary` | `#8A8A8A` (placeholder) | `brand-secondary` (brass) |
| `--accent-cta` | `#1F1F1F` (placeholder) | `cta-amber` |
| `--accent-signal` | `#6B6B6B` | `success-green` (approved stamps/checks) |

Rules: never raw hex in components; tokens defined once in `globals.css` + `tailwind.config.ts`; no gradients anywhere except optional 2-stop *same-hue* depth wash on hero plates.

---

## 2. Motion System

### 2.1 Engine Decision (LOCKED)
- **No animation libraries.** No GSAP, no Lenis, no framer-motion. Motion JS budget: **≤ 8KB per page** (Tier A), ≤ 3KB (Tier B), 0KB (Tier C).
- **Scroll-scrubbed choreography** → native **CSS scroll-driven animations** (`animation-timeline: scroll()` / `view()`), `position: sticky` pinning, zero JS.
- **Pointer/interactive scrub** (loupe drag, digit rolls, active-chapter detection) → one shared **~6KB utility** (`src/lib/motion.ts`: IntersectionObserver + single rAF loop, reduced-motion aware).
- **Fallback ladder:** Chrome/Edge get full choreography → Safari/Firefox get the reduced pattern (120ms opacity/position states; horizontal timeline falls back to the native scroll-snap strip) → `prefers-reduced-motion: reduce` gets instant final states everywhere. One component, three behaviors — no separate codebase.
- Never stack CSS transitions on scroll-scrubbed transforms. Max **8 concurrent scrubbers** per page (Tier A). Refresh trigger measurements once after fonts + images settle (`document.fonts.ready` + image load).

### 2.2 Easing Tokens (amends rule 01 §4)
| Token | Curve | Duration | Applies to |
|---|---|---|---|
| `--ease-draft` | `cubic-bezier(0.22, 1, 0.36, 1)` | 650–900ms | Editorial reveals, clip shutters, drawer entrances |
| `--ease-detent` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | 220–320ms | Sheet tabs, authority scrubber, pill snaps, loupe handle |
| `--ease-rule` | `cubic-bezier(0.65, 0, 0.35, 1)` | 500–700ms | Hairline border draws, index underlines, progress ticks |
| `--ease-linear-scrub` | linear, scrubbed | — | Parallax ratios, loupe ruler, horizontal timeline |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | 150ms | **Popup system ONLY** — banned from page choreography |

### 2.3 Parallax Speed Ratios (scroll-relative multipliers)
| Layer | Ratio | Guardrail |
|---|---|---|
| Sheet rail & hairline grid | 0.00x pinned | zero drift |
| Background architectural plates | 0.84x–0.90x | total travel ≤ 6–10% of container height inside `overflow: hidden` mask |
| CAD / redline underlays | 0.95x–1.00x | near-locked registration |
| Primary copy & title blocks | 1.00x | entrance masks only, no continuous drift |
| Foreground callouts, sheet numbers, stamps | 1.08x–1.16x | slight lead, never detaching from parent frame |

### 2.4 Sheet-by-Sheet Choreography (Tier A pages)
| Sheet | Trigger range | Choreography |
|---|---|---|
| **SH-01 Hero plate** | mount 0–1.2s | Plate settles from `inset(24px) scale(1.03)` → `inset(16px) scale(1)` (`--ease-draft`); display lines mask-translate up, 45ms stagger (AR: +15% mask padding) |
| | scrub `top top → +=320px` | Outer margin 16px → 0 (edge-to-edge); photo drifts 0.88x; bottom jurisdiction ticker lifts −12px and fades into the top index rail |
| **SH-02 Authority Dossier** | pin `top 12% → bottom 88%` | Left chapters scroll; right spec sheet pinned; on chapter change (center 60% entry): active rule draws 0→100% (`--ease-rule`), spec sheet 12px vertical clip-wipe (`--ease-detent`), tabular counters roll once |
| **SH-03 Redline Loupe** | reveal `top 82% → top 35%`, scrub 0.6 | Stage unrolls `clip-path: inset(0 0 100% 0)` → `inset(0)`; divider tracks pointer with damped lerp 0.14 |
| **SH-04 Horizontal Approval Path** | pin `top top → +=240%` (desktop) | Vertical scroll maps 0→100% to stage `translateX`; bottom ruler ticks translate at 1.35x (vernier parallax); each phase highlights as its center crosses 50–60% viewport width |
| **SH-05 Case Dossiers / Closing** | stagger `top 88% → top 45%` | Asymmetric plates enter with horizontal clip sweeps, 70ms stagger max, 0.86x inner image lag; footer curtains up 48px (`--ease-draft`, zero bounce) |

**AEO carve-outs (override everything):** Direct Answer block, H1, stats numerals, and FAQ text render in final state — never masked, clipped, or scroll-delayed. Decorative layers are `aria-hidden`. The jurisdiction ticker is crawlable links to the matching spokes.

---

## 3. Three Signature Interactions (Tier A only)

### 3.1 Redline-to-Reality Loupe
- **What:** Full-width stage showing a real built Dubai interior; a draggable vertical drafting ruler reveals the CAD/MEP/redline drawing underneath at identical scale and registration.
- **Desktop:** pointer-tracking divider (lerp 0.14, `--ease-linear-scrub`); custom reticle cursor labeled `DRAG` / `INSPECT` inside stage bounds only (default cursor never fully hidden — reticle supplements it).
- **Mobile:** no reticle; a 44×44px thumb handle on the split line. `touch-action: pan-y` on the container; `touch-action: none` only while the handle is actively pressed (`pointerdown`) so page scroll is never captured.
- **Asset dependency:** matched pairs (drawing + photo of the same space, same scale). Until real photography exists, ships as branded line-art SVG plate ↔ neutral branded placeholder, homepage only.

### 3.2 Sticky Authority Dossier Switcher
- **What:** Split-screen — left column holds jurisdiction chapters (DM · DCD · DDA · Trakhees · Emaar · Nakheel); right panel is a pinned structured spec sheet (required drawings, NOC dependencies, submission sequence, inspection milestones) that cross-fades per chapter.
- **Motion:** hairline horizontal wipes + tabular-number roll transitions on spec change.
- **Data:** every number comes from human-verified fact sheets (`src/data/fact-sheets/`) — no fabricated review timelines.
- **Mobile translation:** docked sticky index rail (48–56px, horizontal scroll, 2px sliding hairline underline, `--ease-detent` 240ms) + one spec sheet at a time beneath it (180ms vertical clip-wipe + 8px settle, zero height-jump via `grid-template-rows: 1fr` transition); optional "View full checklist" opens a native bottom drawer (drag-to-dismiss), never a giant accordion.

### 3.3 Horizontal Approval Path (Pinned Timeline)
- **What:** Desktop pins one section while vertical scroll drives a horizontal blueprint strip: Concept → Authority Submission → Comment Resolution → Site Inspection → Completion Certificate.
- **Desktop:** `position: sticky` + CSS scroll timeline; bottom ruler tick track scrubs at 1.35x for vernier feedback.
- **Mobile / fallback:** native `display: flex; overflow-x: auto; scroll-snap-type: x mandatory` strip; each phase `flex: 0 0 84vw; scroll-snap-align: center` (next card peeks ~8vw); `touch-action: pan-y pinch-zoom` on the outer wrapper so vertical scroll is never trapped; ruler indicator syncs via `scrollLeft / maxScroll` in the shared rAF utility (or `animation-timeline: scroll(x)` where supported).

---

## 4. Page-Tier Matrix

| Tier | Pages | Motion allowance | Signatures |
|---|---|---|---|
| **A — Signature** | Homepage, `/fitout-approvals`, `/fitout-works`, the 16 spokes (EN + AR) | Full choreography; ≤ 8 concurrent scrubbers; ≤ 8KB motion JS | Loupe, Dossier Switcher, Horizontal Path (spokes get the mini HowTo strip variant) |
| **B — Editorial** | Guides (90), areas (15), projects (10), works×area (60) | Entry-only: IO clip shutters, one parallax accent max, digit rolls once on intersect; ≤ 3KB | Sheet framing + title blocks (static); before/after loupe on project pages only |
| **C — Utility** | Quote wizard, contact, about, privacy, 404 | `--ease-detent` micro-interactions only; 0 motion JS | None |

### 4.1 Mapping the 13-section approval spoke contract onto Sheets
| Sheet | Contract section | Motion |
|---|---|---|
| SH-01 | H1 + Direct Answer + jurisdiction ticker | final-state text; plate/ticker animate only |
| SH-02 | Stats Strip | tabular digit rolls (once) |
| SH-03 | What it is / Who needs it | static |
| SH-04 | Documents table + disclaimer row | entry clip sweep on the sheet frame only |
| SH-05 | HowTo process | mini horizontal strip (native snap on all viewports) |
| SH-06 | Timeline & cost table + disclaimer row | static table, animated sheet rule |
| SH-07 | Top rejection reasons | redline annotation reveals (`--ease-rule` line draws) |
| SH-08 | Anonymized case + Why us | staggered plate sweep |
| SH-09 | FAQ 5–8 (+ verbatim `FAQPage` schema) | final-state; accordion opens with `--ease-detent` |
| SH-10 | Related anchor sentences + CTA | static links, CTA magnetic hover |

Works spokes (11 sections) map to SH-01–SH-09 with the gallery sheet replacing the rejection sheet. Guides = 3 sheets max (answer / detail / links-up) — Tier B, no scrubbing.

---

## 5. Mobile Translation Matrix (locked)

| Feature | Desktop (≥ 1024px) | Mobile (< 768px) |
|---|---|---|
| Scroll authority | Native + CSS scroll-driven timelines | Native momentum scroll, `100svh` units for pinned/full-bleed frames |
| Approval Timeline | Pinned vertical→horizontal scrub | Native `scroll-snap` strip, 84vw peek |
| Authority Dossier | Split-screen sticky spec sheet | Sticky index rail + single-sheet cross-wipe |
| Parallax | Multi-layer 0.84x–1.16x | Disabled, or single 0.94x plate shift / static entry clip |
| Redline Loupe | Pointer tracking + reticle | 44px thumb handle, scoped `touch-action` |
| Smooth-scroll hijacking | Not used anywhere | Never (`pointer: coarse` sanity guard in `motion.ts`) |

---

## 6. Arabic / RTL Additions

1. **Wipe direction flips:** clip-path shutters and horizontal sweeps run right-to-left on `/ar/` via `dir`-aware keyframes (`.rtl` variants) or logical `translateX`; never physical `left/right` CSS.
2. **Mask padding:** AR headline masks get +15% line-box padding (`leading-[1.9]` baseline) so diacritics never clip.
3. **Mirroring:** sheet index rail, jurisdiction ticker, horizontal timeline, and dossier split-screen mirror via CSS logical properties (`inset-inline-start`, `margin-inline`, `border-inline`).
4. **Numerals:** Western digits sitewide (UAE commercial norm) — tabular rolls identical in both languages.
5. **Display clamp:** AR caps one step lower than EN (longer word morphology).
6. **Ticker:** authority acronyms stay Latin (DM · DCD · DDA) in both locales; surrounding labels localize natively.

---

## 7. Micro-Interactions (human-craft signals)

- **Magnetic CTAs:** primary buttons pull 4–8px toward pointer on hover with a hairline border draw / fill sweep (`--ease-detent`) — no drop-shadow lifts.
- **Tabular counters:** turnaround metrics / approved sq.ft. roll vertically once on viewport entry.
- **Drafting cursor:** reticle with `DRAG` / `INSPECT` label inside interactive stages only; desktop only; default cursor remains functional.
- **Sheet tabs:** navigation/service switchers styled as physical title blocks — sheet numbers (SH-01, SH-02), scale markers, crisp detent transitions (`--ease-detent`).
- **Filter pills / drawers:** short damped detents — no rubbery overshoot.

---

## 8. Asset Dependencies (blocking, tracked in `src/data/media.ts`)

| Asset | Spec | Blocking for |
|---|---|---|
| Loupe matched pairs (drawing + built photo, same scale) | AVIF ≤ 70KB each side, 800×600+ | Loupe with real imagery (placeholder pair unblocks build) |
| Hero plates per Tier A page | AVIF ≤ 90KB, 1600×900, real Dubai architecture | SH-01 on spokes/hubs |
| Dossier spec data per authority | human-verified fact sheets only | Dossier Switcher content |
| Branded line-art SVG plate set (CAD/redline vocabulary, locked icon set strokes) | inline SVG ≤ 60KB total per page | Loupe placeholder, rejection annotations, process scenes |
| OG templates (EN/AR per page type) | 1200×630 JPG/PNG ≤ 300KB | Social sharing (skin phase) |

All media flows through `scripts/optimize-media.mjs` → `public/media/`, registered in `src/data/media.ts` with `altEn`/`altAr`. No stock photos presented as our work — neutral branded placeholders until real photography arrives.

---

## 9. Component Inventory (new)

```
src/components/
├── editorial/
│   ├── SheetFrame.tsx          # sheet + title block + hairline separators
│   ├── SheetIndexRail.tsx      # sticky nav rail with progress hairline (<nav>, real links)
│   ├── GridSpine.tsx           # 12-col hairline background layer (aria-hidden)
│   ├── JurisdictionTicker.tsx  # hero-bottom authority links (crawlable)
│   ├── TechnicalLabel.tsx      # 11-12px mono uppercase label primitive
│   └── StatRoll.tsx            # tabular digit-roll counter (IO, once)
├── signatures/
│   ├── RedlineLoupe.tsx        # split-view comparison stage + handle/reticle
│   ├── DossierSwitcher.tsx     # sticky authority chapters + spec sheet
│   └── ApprovalPath.tsx        # pinned horizontal timeline / mobile snap strip
└── ui/ (existing)              # Button gets magnetic hover + hairline draw variant
src/lib/motion.ts               # shared ~6KB IO + rAF utility (reduced-motion aware)
src/styles/scroll-timelines.css # CSS scroll-driven animation definitions + RTL variants + fallbacks
```

---

## 10. Rule-File Propagation (Phase 0 deliverable)

1. **New `.roo/rules/07-FITOUT-EDITORIAL-DESIGN-SYSTEM.md`** — this plan condensed into rule form: thesis, ban list, spine/sheet/title-block specs, role tokens, motion engine + tokens + ratios + choreography tables, three signatures, tier matrix, mobile matrix, RTL additions, asset dependencies.
2. **Amend `01-FITOUT-DESIGN-TOKEN-SYSTEM.md` §4** — replace motion token table with §2.2 of this plan; note `--ease-spring` restricted to popup system.
3. **Amend `06-FITOUT-MEDIA-MOTION-MASTER.md` §3.1** — keep the library ban; explicitly permit CSS scroll-driven animations + the shared `motion.ts` utility; add tier budgets (8KB/3KB/0KB) and the fallback ladder.

---

## 11. Build Phases & Gates

### Phase 0 — Lock the System
- [ ] Write rule file 07; amend rules 01 + 06
- [ ] Define role tokens in `globals.css` + `tailwind.config.ts` (grayscale values)
- [ ] Add easing tokens; remove choreography access to `--ease-spring`
- **Gate:** rules consistent, tokens compile, zero raw hex outside token files

### Phase 1 — Grayscale Wireframe (Tier A homepage + one approval spoke)
- [ ] `GridSpine`, `SheetFrame`, `SheetIndexRail`, `TechnicalLabel`, `JurisdictionTicker`
- [ ] `motion.ts` utility + `scroll-timelines.css` with RTL variants + reduced-motion + fallback ladder
- [ ] Build homepage SH-01→SH-05 and `/fitout-approvals/dm-fitout-approval` SH-01→SH-10 in grayscale role tokens
- [ ] Direct Answer / FAQ / H1 carve-outs verified (final state, crawlable, `aria` audit clean)
- **Gate:** visual sign-off in pure grayscale; keyboard + screen-reader pass; reduced-motion pass

### Phase 2 — Signatures
- [ ] `RedlineLoupe` (placeholder pair), `DossierSwitcher`, `ApprovalPath` (desktop scrub + mobile snap strip)
- [ ] Mobile matrix behaviors verified at 360–390px and 768px portrait
- [ ] RTL mirror pass on `/ar/` homepage
- **Gate:** Lighthouse mobile + desktop ≥ 90 on homepage + spoke (EN + AR); TBT < 100ms; CLS < 0.05; motion JS ≤ 8KB

### Phase 3 — Skin & Propagate
- [ ] Bind brand palette to role tokens (one-file change); logo + custom icons locked
- [ ] Propagate sheet framing to Tier B templates (guides/areas/projects — entry-only motion) and Tier C
- [ ] Bilingual parity audit (EN/AR sheet-by-sheet)
- **Gate:** Lighthouse ≥ 90 on 5 EN + 5 AR URLs, mobile + desktop; full pre-launch checklist from rule 03

### Phase 4 — Harden
- [ ] Cross-browser sweep: Chrome/Edge (full), Safari/Firefox (fallback ladder), iOS Safari + Android Chrome
- [ ] Scroll-isolation audit (no trapped vertical scroll anywhere)
- [ ] Performance budget re-check per tier; concurrent-scrubber count ≤ 8
- **Gate:** all baseline URLs green; sign-off

---

## 12. Verification Checklist (summary)

- [ ] Structure approved in grayscale before any brand color applied
- [ ] No banned patterns: gradients, glass cards, glow borders, equal-height card grids, spring choreography
- [ ] Every scroll-scrubbed effect has: reduced-motion path, Safari/Firefox fallback, `transform/clip-path/opacity`-only animation
- [ ] Direct Answer, H1, stats, FAQ: final-state, server-rendered, un-masked
- [ ] Sheet index rail + ticker = real `<a href>` links
- [ ] `100svh` on all pinned/full-bleed frames; `touch-action` isolation on loupe + snap strip
- [ ] RTL wipe direction, mask padding, display clamp, mirroring verified on `/ar/`
- [ ] PageSpeed ≥ 90 on the gate sample; motion JS within tier budget
