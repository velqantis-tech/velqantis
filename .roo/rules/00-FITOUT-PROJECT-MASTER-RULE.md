# FITOUT PROJECT MASTER RULE — READ THIS FIRST
# Location: .roo/rules/00-FITOUT-PROJECT-MASTER-RULE.md
# Applies to: ALL AI agents, ALL sessions, ALL tasks for the Interior Fitout project
# Priority: CRITICAL — must be loaded before any other FITOUT rule file
# Note: The older numbered rule files (00-PROJECT-MASTER-RULE.md etc.) belong to the
# previous dubaiapprovalconsultants.com project and are REFERENCE ONLY. For this
# project, the FITOUT-prefixed rule set is authoritative.

---

## 1. PROJECT IDENTITY

| Field | Value |
|---|---|
| **Company Legal Name** | `[COMPANY LEGAL NAME]` — placeholder, replace before implementation |
| **Trading Name** | `[TRADING NAME]` — placeholder |
| **Domain (PRIMARY)** | `https://www.[domain].com` |
| **App Subdomain** | `app.[domain].com` (client PWA) |
| **Admin Subdomain** | `admin.[domain].com` (admin panel) |
| **Phone** | `[+971XXXXXXXXX]` |
| **WhatsApp** | `[+971XXXXXXXXX]` |
| **Email** | `[email@domain]` |
| **Lead Notification Email** | `[leads@domain]` |
| **Target Location** | Dubai, United Arab Emirates |
| **Tech Stack** | Next.js 15 (App Router ONLY), Tailwind CSS v4, TypeScript strict, Vercel, Supabase (app + admin only) |
| **Languages** | English (primary, root routes) + Arabic (native GCC copy, `/ar/` routes) |
| **Primary Goal** | #1 on Google organic + Local Pack + AI search engines (Google AI Overviews, ChatGPT Search, Perplexity) in EN and AR |

> When the user supplies real credentials and brand assets, update this table first,
> then propagate to `src/lib/constants.ts`, schema generators, and footer in the build.

---

## 2. DOMAIN & URL CONFIGURATION — CRITICAL

**Every canonical URL, hreflang tag, schema `@id`, and sitemap entry uses:**
```
https://www.[domain].com
```

### URL patterns
| Page Type | Pattern | Example |
|---|---|---|
| Approval service pages | `/fitout-approvals/{slug}` | `/fitout-approvals/dm-fitout-approval` |
| Works / commercial pages | `/fitout-works/{slug}` | `/fitout-works/office-renovation` |
| Works × Area pages | `/fitout-works/{slug}/{area}` or `/{work}/{area}` per mega plan | `/office-renovation/business-bay` |
| Guide / Q&A pages | `/guides/{slug}` | `/guides/fitout-approval-cost-dubai` |
| Area pages | `/areas/{slug}` | `/areas/business-bay` |
| Project case studies | `/projects/{slug}` | `/projects/office-fitout-business-bay` |
| Arabic mirrors | `/ar/{same-path}` with Arabic slugs | `/ar/موافقة-تشطيب-بلدية-دبي` |
| Static pages | `/{page}` | `/about-us`, `/contact-us` |

---

## 3. CORE PRINCIPLES

1. **One task at a time.** Complete one file/task, verify, then proceed. No parallel edits.
2. **Never change what isn't in scope.** Task about Header → do not touch Footer.
3. **Design tokens first.** Never raw hex in components — only Tailwind classes mapped to tokens (see 01-FITOUT-DESIGN-TOKEN-SYSTEM.md).
4. **Mobile-first.** Build and test at 360–390px before desktop.
5. **Bilingual by design.** Every page ships EN + native-GCC Arabic together. Arabic is original copy, never word-for-word translation. RTL via CSS logical properties only.
6. **No JavaScript-only navigation.** All links are real server-rendered `<a href>`.
7. **Semantic HTML.** `<header>`, `<footer>`, `<nav>`, `<main>`, `<section>`, `<article>` — never div soup.
8. **Accessibility.** `aria-label` on interactive elements; respect `prefers-reduced-motion` for ALL motion.
9. **No fabricated numbers.** Fees, timelines, project counts, reviews come only from human-verified fact sheets (`src/data/fact-sheets/`) or are marked `needs-review`.
10. **Performance floor: PageSpeed Insight 90+** on every page type, mobile and desktop, enforced at every phase gate.
11. **NAP byte-for-byte identical** across footer, all JSON-LD, Google Business Profile, and contact page.

---

## 4. FILE STRUCTURE (DO NOT MODIFY WITHOUT APPROVAL)

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout — fonts, metadata, GTM, pixels (via site-config)
│   ├── page.tsx                # Homepage
│   ├── ar/                     # Arabic route tree (1:1 mirror, Arabic slugs)
│   ├── fitout-approvals/
│   │   ├── [slug]/page.tsx     # 6 approval spokes
│   │   └── page.tsx            # Approvals hub
│   ├── fitout-works/
│   │   ├── [slug]/page.tsx     # 10 works + commercial spokes
│   │   └── page.tsx            # Works hub
│   ├── guides/[slug]/page.tsx  # 90 guide/Q&A pages
│   ├── areas/[slug]/page.tsx   # 15 area pages
│   ├── projects/[slug]/page.tsx# 10 case studies
│   ├── get-a-quote/page.tsx    # Multi-step quote wizard
│   ├── about-us/, contact-us/, privacy-policy/
│   ├── sitemap.ts, robots.ts, not-found.tsx
├── components/
│   ├── layout/                 # Header, Footer, MegaMenu, MobileNav, LanguageSwitch
│   ├── logo/                   # Logo components (LOCKED after Phase 1)
│   ├── icons/                  # Custom fitout icon set (LOCKED after Phase 1)
│   ├── analytics/              # PageViewTracker, MetaPixelTracker
│   ├── popup/                  # PopupProvider, DynamicPopup, PopupForm
│   ├── sections/               # Hero, StatsStrip, Tables, FAQ, CTA, etc.
│   ├── media/                  # OptimizedImage, VideoFacade, MotionScene
│   └── ui/                     # Button, Card, Badge, Accordion
├── lib/                        # analytics.ts, schema.ts, constants.ts, site-config.ts, meta-pixel.ts
├── data/                       # approvals.ts, works.ts, guides.ts, areas.ts, projects.ts + -ar.ts
└── types/                      # Shared TypeScript types
/public/
├── favicon.*  manifest.json    # LOCKED after Phase 1
├── icons/                       # PWA icons
└── media/                       # images, video posters, OG images
```

---

## 5. RULE LOADING ORDER (FITOUT set)

1. `00-FITOUT-PROJECT-MASTER-RULE.md` — this file
2. `01-FITOUT-DESIGN-TOKEN-SYSTEM.md` — colors, typography, spacing, motion tokens
3. `02-FITOUT-SEO-GEO-AEO-MASTER.md` — SEO/AEO/GEO standards for all pages
4. `03-FITOUT-TECHNICAL-SEO-SCHEMA.md` — JSON-LD, canonical, hreflang, performance
5. `04-FITOUT-SLUGS-CATEGORIES-INTERNAL-LINKING.md` — slug system, taxonomy, anchor sentences
6. `05-FITOUT-LOCAL-RANKING-SYSTEM.md` — GBP, citations, reviews, area strategy
7. `06-FITOUT-MEDIA-MOTION-MASTER.md` — images, video, motion graphics, optimization

---

## 6. NAP CONSISTENCY — NON-NEGOTIABLE

Name, Address, Phone must be byte-for-byte identical across:
- Footer (EN + AR)
- All JSON-LD schema (`Organization` / `LocalBusiness`)
- Google Business Profile
- Contact page
- Quote wizard success screens and email templates

If any discrepancy is found during a task, flag it immediately. Do not proceed until resolved.
