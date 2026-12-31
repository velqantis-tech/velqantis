# AI Automation Website — Stack Decision Brief (For Claude AI)

> **Purpose of this document**
> This file is written to be handed directly to Claude AI (or any AI build agent) as authoritative
> context for planning and building the **new AI Automation company website**.
>
> **Standing constraint:** Do NOT modify any files, folders, or code in the existing Wasleen
> project. This document is a planning artifact only. It describes what to **keep**, what to
> **extend**, and what to **avoid** for the new brand's stack.
>
> **How Claude should use this file:**
> 1. Treat Section 1 (Verdict) as a locked architectural decision unless the user overrides it.
> 2. Treat Section 5 (Recommended Target Stack) as the build baseline.
> 3. Treat Section 8 (Anti-Recommendations) as hard rules.
> 4. Do not introduce any tool listed as "Do Not Add."
> 5. Where a decision depends on an unresolved business input, flag it instead of guessing
>    (see Section 10 — Open Decisions).

---

## 1. Executive Verdict

**Question asked:** *Is our current stack enough for an AI Automation company website? Do we need
a different stack? Any modifications or additions?*

**Answer:**

| Question | Answer |
|---|---|
| Is the current core stack enough? | **Yes — the framework foundation is ideal and correct.** |
| Do we need a different stack? | **No. Switching frameworks would cost us our biggest advantage.** |
| Any modifications/additions? | **Yes — add a motion layer, a functional/automation layer, and a B2B tracking layer.** |

**Core principle:**

> **Do not change the framework. Extend the capability layer.**

The existing stack was optimized for a *content/SEO brochure site*. The AI Automation brand has
the **same foundation** but a **different capability layer**. The framework stays; the functional,
motion, and B2B-tracking layers get added.

---

## 2. Why This Verdict (Reasoning)

1. **Next.js 15 App Router is the correct framework** for a marketing + content + light-app
   website. It is the same foundation used by modern AI/SaaS companies.
2. **The existing SEO/GEO/schema architecture is a competitive moat.** Most AI companies launch on
   Webflow/Framer with far weaker technical SEO. Porting this layer puts the new brand ahead of
   ~90% of AI automation sites on day one.
3. **"Stack" hides two different things.** The word conflates:
   - the **framework stack** (which technology renders the site), and
   - the **capability stack** (what the site can actually do).
   The framework stack is complete. The capability stack is where gaps exist.
4. **"Perfect automation in the website" cannot be delivered by a static content site.** It
   requires a functional layer (forms, CRM, booking, email, optionally an AI assistant backend).

---

## 3. Layer-by-Layer Assessment

```mermaid
flowchart TD
    A[Framework Layer] --> A1[Next.js 15 App Router]
    A --> A2[React 19]
    A --> A3[TypeScript 5.7]
    A --> A4[Tailwind v4]
    A --> A5[Vercel Deploy]

    B[Content plus SEO GEO Layer] --> B1[JSON-LD schema engine]
    B --> B2[llms.txt and GEO engine]
    B --> B3[Bilingual ar routing]
    B --> B4[pSEO engine]

    C[Design and Motion Layer] --> C1[Design tokens]
    C --> C2[Motion and interaction]
    C --> C3[Interactive demos]

    D[Functional and Automation Layer] --> D1[Forms and validation]
    D --> D2[CRM and booking]
    D --> D3[Email automation]
    D --> D4[AI assistant backend]

    E[Tracking and Conversion Layer] --> E1[GTM and GA4]
    E --> E2[B2B LinkedIn tracking]
    E --> E3[Consent Mode v2]
```

| Layer | Current Status | Verdict for AI Automation Brand |
|---|---|---|
| **A — Framework** | Mature | ✅ **Keep exactly as-is** |
| **B — Content / SEO / GEO** | Mature, portable | ✅ **Port the architecture, rebuild the content model** |
| **C — Design & Motion** | Deliberately minimal | ⚠️ **Needs additions** — biggest gap |
| **D — Functional / Automation** | Almost absent | ❌ **Must add** — automation needs a backend |
| **E — Tracking** | Good, but consumer-leaning | ⚠️ **Extend for B2B** |

---

## 4. What Is Already Portable (Zero Rethink Needed)

These patterns transfer directly to the new brand and should be reused (as patterns, not copied
verbatim):

- **Technical SEO foundation** — canonical tags, hreflang, sitemap, robots, metadata.
- **GEO / AI-search layer** — `llms.txt` + `llms-full.txt`, entity resolution, fluff stripping,
  direct-answer blocks.
- **JSON-LD entity graph** — `@id`-linked schema generators with a shared entity model.
- **Single-container analytics discipline** — one GTM container, a `trackEvent()` wrapper, no
  direct gtag calls anywhere in components.
- **Design-token architecture** — Tailwind v4 CSS variables (the *architecture*, not the visual
  identity).
- **Performance configuration** — image formats (WebP/AVIF), aggressive caching, security headers.
- **Feature flags** — used to roll out motion/assistant features safely.
- **One-task-at-a-time build discipline** and verification gates.

> These are the reusable assets. The new brand gets a **new visual identity** and a **new content
> model**, but inherits this engineering discipline.

---

## 5. Recommended Target Stack (Current + Additions)

```mermaid
flowchart LR
    subgraph KEEP[KEEP - Zero Change]
        K1[Next.js 15 App Router]
        K2[React 19 plus TypeScript 5.7]
        K3[Tailwind v4]
        K4[Vercel plus sharp plus Speed Insights]
        K5[GTM GA4 Meta Pixel]
        K6[Schema plus GEO engine]
    end

    subgraph ADD[MODIFY - Extend]
        M1[motion plus Tailwind animations plus Rive]
        M2[React Hook Form plus Zod]
        M3[HubSpot CRM plus Cal.com booking]
        M4[LinkedIn Insight plus Server GTM plus CMP]
        M5[Resend email]
    end

    subgraph OPT[OPTIONAL - If ambition demands]
        O1[Payload CMS]
        O2[Postgres Neon or Supabase]
        O3[Vercel AI SDK assistant]
        O4[PostHog funnels]
    end
```

### 5.1 Priority Tier — Must-Have (Before Launch)

1. **Motion library** — `motion` (the renamed Framer Motion package) + Tailwind v4 `@theme`
   animations. AI/tech buyers expect motion; its absence reads as "outdated."
2. **Type-safe forms** — React Hook Form + Zod, submitted via Next 15 Server Actions.
3. **CRM integration** — HubSpot (B2B standard) or Pipedrive.
4. **Meeting booking** — Cal.com (open-source, brandable) or Calendly.
5. **B2B tracking** — LinkedIn Insight Tag + Consent Mode v2 + a CMP.
6. **New B2B information architecture** — `/solutions`, `/industries`, `/integrations` hubs.

### 5.2 Priority Tier — Should-Have (Launch or Shortly After)

7. **Transactional email** — Resend.
8. **Server-side GTM** — better match quality, ad-blocker/iOS resilience.
9. **Headless CMS** — Payload CMS (Next.js-native) if content velocity is high; Sanity as
   alternative.
10. **Product analytics** — PostHog (funnels + session replay) alongside GA4.

### 5.3 Priority Tier — Nice-to-Have (Differentiators)

11. **On-site AI assistant** — Vercel AI SDK (`ai` package) streaming from an LLM API route for
    lead qualification.
12. **Interactive vector demos** — Rive for automation-flow visuals.
13. **Client portal + database** — Postgres (Neon/Supabase) if a logged-in area is required.

---

## 6. Gap Detail — Where the Current Stack Falls Short

### Gap 1 — Motion & Interaction Design (Largest Gap)

The existing rules **explicitly ban `framer-motion`** and favor performance over motion. That is
correct for a consultancy brochure site and **wrong** for an AI automation brand, where motion is
expected.

**Recommended motion tooling:**

| Need | Tool | Rationale |
|---|---|---|
| Micro-interactions, reveals | **Tailwind v4 `@theme` + CSS** | Zero JS cost, protects Core Web Vitals |
| Scroll-triggered / layout transitions | **`motion`** | Purpose-built, tree-shakeable, respects `prefers-reduced-motion` |
| Complex interactive product demos | **Rive** or **Lottie** | Vector, small, interactive — ideal for automation flows |
| Hero animation | **CSS + SVG** (as today) or Rive | Keeps LCP fast |

> **Decision rule:** CSS-first → `motion` second → Rive only where the interaction *is* the product.

### Gap 2 — The "Automation" Functional Layer

| Capability | Recommended Tool | Priority |
|---|---|---|
| Type-safe forms | React Hook Form + Zod (Next 15 Server Actions) | Must |
| CRM lead capture | HubSpot or Pipedrive | Must |
| Meeting booking | Cal.com or Calendly | Must |
| Transactional email | Resend | Should |
| Lead storage / database | Postgres (Neon / Supabase) | Should |
| On-site AI assistant | Vercel AI SDK + LLM API route | Should (differentiator) |

### Gap 3 — B2B Tracking

Current tracking is solid but consumer-leaning (Meta Pixel + GTM). For B2B AI buyers, add:

| Addition | Why |
|---|---|
| LinkedIn Insight Tag + Conversions API | Primary B2B paid channel — currently absent |
| Server-side GTM | iOS/ad-blocker resilience, better match quality |
| Consent Mode v2 + a CMP | Legal for EU/GCC/US; required for accurate modeling |
| PostHog (optional) | Funnel + session replay for a complex B2B journey |

### Gap 4 — Content Model Reshape

The schema engine is generic; the **types** must change for B2B:

| Existing Model | AI Automation Model |
|---|---|
| `Service` (approval) | `SoftwareApplication` / `Product` for products; `Service` for consulting |
| Authority hubs (DM/DDA/DEWA) | `/solutions/{problem}`, `/industries/{vertical}`, `/integrations/{tool}` |
| FAQ/HowTo heavy | Case-study (`Article`) + ROI/outcome proof heavy |
| pSEO mass pages | ⚠️ Reduce or quality-gate — mass pages read as spam in B2B |

### Gap 5 — CMS (If Content Velocity Is High)

If non-developers will publish case studies/blogs, add a headless CMS. **Payload CMS** fits best
(Next.js-native, self-hostable). Sanity is the alternative.

---

## 7. Alternative Stacks — Comparison (Why We Keep Next.js)

| Stack | Verdict for this project |
|---|---|
| **Next.js 15 (current)** | ✅ **Best fit** — SEO/GEO control, App Router, Server Actions, Vercel, huge ecosystem |
| Astro | Good for content, weaker for interactive product demos |
| Remix / React Router 7 | Viable, but less mature ecosystem than Next.js here |
| Nuxt / SvelteKit | No compelling reason to switch; adds relearning cost |
| Webflow / Framer | ❌ Loses the technical SEO/GEO control we explicitly want to preserve |

**Conclusion:** keep Next.js. Switching would throw away the proven SEO/GEO/schema architecture.

---

## 8. Anti-Recommendations (Do NOT Add)

- ❌ **Do not switch frameworks** — Next.js is correct.
- ❌ **Do not add styled-components / CSS-in-JS** — Tailwind v4 stays.
- ❌ **Do not add a heavy UI kit** (MUI / Chakra) — build on Tailwind + `lucide-react`.
- ❌ **Do not add a client state manager** (Redux/Zustand everywhere) — Server Components + URL
  state handle most needs.
- ❌ **Do not blindly copy the pSEO engine** — mass programmatic pages risk B2B trust penalties;
  quality-gate aggressively.
- ❌ **Do not launch bilingual `/ar` unless GCC is a core market** — adds ~40% complexity with no
  return if buyers are global/English.
- ❌ **Do not add new dependencies without explicit approval** once the build phase begins.

---

## 9. Modifications to Existing Patterns (Not New Tools)

| Existing Pattern | Modification Needed |
|---|---|
| Two-tier AI bot policy in robots | For an AI company, be **generous to live-search crawlers** (we want to be cited) |
| Analytics `trackEvent()` wrapper | Extend event taxonomy: `demo_request`, `roi_calculator`, `booking_complete`, `chat_started` |
| JSON-LD schema generators | Add `SoftwareApplication`, `Product`, `CaseStudy` builders; keep the `@id` graph |
| Design tokens | New visual identity, **same token architecture** |
| Feature flags | Keep — useful for rolling out motion/assistant features |

---

## 10. Open Decisions (Blocking — Flag, Do Not Guess)

Claude must not finalize the stack until these are answered by the user:

1. **Domain / brand name** — determines canonical URLs and schema `@id` values.
2. **Target market** — GCC-only vs. global; decides whether `/ar` is required.
3. **Business model** — product (SaaS), services (consulting), or hybrid; drives schema types and IA.
4. **Primary conversion action** — demo booking, lead form, or trial signup; drives the functional
   layer and event taxonomy.
5. **Content velocity / publishing owner** — decides whether a headless CMS is required at launch.

---

## 11. Bottom Line

| Question | Answer |
|---|---|
| Is the current stack enough? | **For content/SEO/GEO — yes, more than enough.** |
| Do we need a different stack? | **No. Changing frameworks would cost us our biggest advantage.** |
| Any modifications/additions? | **Yes — add a motion layer, a functional/automation layer (forms, CRM, booking), and a B2B tracking layer (LinkedIn, server GTM, consent).** |

**One-sentence strategy:**

> *Keep the Next.js 15 foundation and the entire SEO/GEO/schema architecture; add motion,
> CRM-connected forms, booking, a consent-compliant B2B tracking stack, and selectively add an AI
> assistant + CMS — then rebuild the information architecture and content model around B2B
> automation outcomes rather than authority approvals.*

---

## Appendix A — Stack At a Glance

**KEEP (framework foundation):**
Next.js 15.2.4 App Router · React 19 · TypeScript 5.7 · Tailwind CSS v4 · Vercel · `sharp` ·
`@vercel/speed-insights` · `lucide-react` · GTM/GA4/Meta Pixel · JSON-LD schema engine · GEO/`llms.txt` layer

**ADD (must):**
`motion` + Tailwind animations · React Hook Form + Zod · HubSpot CRM · Cal.com booking ·
LinkedIn Insight Tag · Consent Mode v2 + CMP · B2B IA (`/solutions`, `/industries`, `/integrations`)

**ADD (should):**
Resend · server-side GTM · Payload CMS · PostHog

**ADD (optional / differentiators):**
Vercel AI SDK assistant · Rive interactive demos · Postgres client portal

**NEVER ADD:**
Alternative framework · CSS-in-JS · heavy UI kit · global state manager · unfiltered pSEO spam pages

---

## Appendix B — Build Sequencing Note

Follow the same phased discipline as the existing project: one task at a time, verify, then
proceed. Suggested macro-order for the new brand:

1. Foundation (Next.js init, tokens, fonts, metadata)
2. Brand & logo system
3. Layout (Header, Footer, Navigation)
4. Analytics + consent (GTM, GA4, Meta, LinkedIn, CMP)
5. Homepage + motion system
6. Information architecture hubs (`/solutions`, `/industries`, `/integrations`)
7. Content pages + case studies
8. Functional layer (forms → CRM, booking, email)
9. Optional: AI assistant, CMS, client portal
10. Performance + schema + GEO finalization
11. Deployment + Search Console / AI-crawler verification

No time estimates. Logical execution order only.
