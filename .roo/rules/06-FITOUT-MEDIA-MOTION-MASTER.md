# FITOUT MEDIA & MOTION MASTER — Images, Video, Motion Graphics
# Location: .roo/rules/06-FITOUT-MEDIA-MOTION-MASTER.md
# Applies to: ALL pages, ALL components, EN + AR
# Must be loaded after 05-FITOUT-LOCAL-RANKING-SYSTEM.md

**Goal:** Premium visual storytelling (fitout is a visual niche) while holding PageSpeed Insight 90+ on every page. Every image/video/motion asset must earn its bytes.

---

## 1. IMAGE SYSTEM

### Formats & budgets
| Slot | Format | Max size | Dimensions | Loading |
|---|---|---|---|---|
| Hero image (page type without video) | AVIF + WebP fallback | 90KB | 1600×900 | `priority` + `fetchpriority="high"` |
| Content inline images | AVIF/WebP | 70KB each | 800×600 | lazy |
| Project gallery thumbs | AVIF/WebP | 40KB each | 600×400 | lazy |
| OG images | JPG/PNG | 300KB | 1200×630 | not rendered |
| Icons | inline SVG | — | 24px grid | — |

- **Total image weight per page: < 200KB.** Enforced at phase gates (Lighthouse).
- All images via `next/image` with explicit `width`/`height` (zero CLS) + responsive `srcset`.
- Alt text: descriptive, bilingual per locale (`altEn` / `altAr` in data). Never "image1". Example: `Before photo of 240 sqm office fitout in Business Bay — open ceiling exposed services`.

### Image content plan (what photography to shoot/collect)
| Collection | Count | Used on |
|---|---|---|
| Before/after sets (per works type) | 8 pairs | Works spokes, projects |
| Joinery close-ups (wardrobes, kitchens, TV units) | 12 | Joinery pages, guides |
| Site-in-progress (approval permits on site, milestone stages) | 10 | Approval spokes, process sections |
| Team/office (real people, credentials) | 6 | About Us, trust sections |
| Area context shots (Business Bay skyline, Marina, etc.) | 15 | Area pages |
| Branded OG templates (per page type, EN/AR text) | 12 templates | Social sharing |

Missing real photos → use a neutral branded placeholder, NEVER stock photos of other companies' work presented as ours (trust + legal risk).

---

## 2. VIDEO SYSTEM

| Asset | Spec | Usage |
|---|---|---|
| Hero loop | 8–12s, muted, autoplay, `preload="none"`, poster first, < 2MB, 720p | Homepage + works spokes hero |
| Project walkthroughs | 30–60s, hosted on YouTube (unlisted or public brand channel) | Project pages, works pages |
| Explainer shorts (approval process, cost factors) | 30–45s, YouTube | Guide pages (optional) |

**Implementation rules (zero performance cost):**
- **Video facade pattern:** render a static poster (`next/image`) + play button; load the YouTube iframe only on click. No third-party JS until user intent.
- Hero loop uses plain `<video>` with poster — no JS player library.
- Every page with an embedded video adds `VideoObject` schema (name, description, thumbnailUrl, uploadDate, duration).
- Videos get bilingual titles/descriptions on YouTube (brand channel).

---

## 3. MOTION GRAPHICS SYSTEM

### 3.1 Principles
- **CSS-first, SVG-second, no animation libraries** (no framer-motion, no GSAP). Budget: motion adds ≤ 8KB JS to a page.
- Every animation respects `prefers-reduced-motion: reduce` → final state shown instantly.
- Motion never delays LCP, never blocks interaction, never runs more than 2 concurrent animations in the viewport.

### 3.2 Motion vocabulary (tokens from 01-FITOUT-DESIGN-TOKEN-SYSTEM.md §4)
| Pattern | Implementation | Where |
|---|---|---|
| Section reveal (fade-up) | IntersectionObserver + CSS transition `duration-slow ease-decelerate` | Section entrances |
| Stagger children | CSS `transition-delay` per index (max 6 items) | Card grids, stats strips |
| Line-drawing scenes | Animated SVG `stroke-dashoffset` (fitout vocabulary: floor plan → furniture → finishes) | Homepage hero, approval process |
| Process step highlight | Sequential step activation on scroll | HowTo sections |
| Count-up stats | JS counter (once, on intersect) | Stats strips |
| Parallax accent | CSS `transform` on scroll (one element max per page) | Hero accents only |
| Micro-interactions | `duration-fast ease-spring` on hover/tap | Buttons, cards, accordion |

### 3.3 Explainer motion scenes (interactive client communication)
Per service cluster, one lightweight animated explainer (SVG, ≤ 60KB total, plays on scroll or tap):

| Scene | Visual story | Placement |
|---|---|---|
| Approval journey | Document icon → stamp → authority badge → approved certificate (4 stages) | Approval spokes hub + spokes |
| Fitout process | Empty room → framing → finishes → furnished (line-art transformation) | Works spokes |
| Cost breakdown | Stacked bars building up (design / approvals / execution / handover) | Cost guides |
| Milestone tracker | Progress line with 6 nodes lighting up sequentially | Homepage, projects |

Rules for scenes: built from the LOCKED custom icon set + brand tokens; exported as inline SVG components (no video files for these — keeps bytes near zero); Arabic versions mirror layout RTL and use Arabic labels (no embedded text in SVG paths — text as HTML or SVG `<text>` with the Arabic font).

---

## 4. PAGE-SPEED 90+ OPTIMIZATION CHECKLIST (per page type gate)

- [ ] LCP element is a priority AVIF image or text (never a video without poster)
- [ ] No render-blocking JS/CSS; fonts subset (`latin` + `arabic`) with `display: swap`
- [ ] All below-fold media lazy; hero media preloaded with `fetchpriority`
- [ ] Third-party = GTM container only; popups/trackers behind `next/dynamic` + user-intent triggers
- [ ] Total page weight < 150KB critical + images < 200KB + fonts < 50KB
- [ ] CLS < 0.05 — explicit dimensions everywhere, reserved sticky-header and hero slots
- [ ] Motion scenes ≤ 8KB JS, reduced-motion safe, max 2 concurrent
- [ ] Lighthouse mobile ≥ 90 and desktop ≥ 90 on the sampled URLs before phase sign-off

---

## 5. MEDIA PRODUCTION WORKFLOW

1. Collect/shoot per the §1.3 content plan → store originals in `/media-src/` (outside `public/`).
2. Export via build script `scripts/optimize-media.mjs` (sharp): AVIF + WebP, 3 sizes each, strips EXIF/GPS (privacy), writes to `/public/media/{collection}/`.
3. Register each asset in `src/data/media.ts` (alt EN/AR, dimensions, credit, project link) — pages reference from this registry only (no hardcoded paths).
4. Phase gate: run Lighthouse + `du -sh public/media` per page route sample.
