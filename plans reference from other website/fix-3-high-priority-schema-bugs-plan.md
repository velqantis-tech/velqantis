# Plan — Fix 3 High-Priority Schema & Duplicate-Component Bugs

> **Mode:** Architect (planning) → Code (implementation after approval)
> **Status:** Draft — awaiting user approval
> **Scope:** STRICTLY the 3 🔴 high-priority findings from `WEBSITE-FULL-AUDIT-REPORT.md`. No other code, content, design, token, or data changes.

---

## 1. Scope Statement (Non-Negotiable)

This plan fixes **exactly 3 bugs**. It will:

- ✅ Touch **only 3 files** (see table below)
- ✅ Only delete duplicate/redundant lines or correct a URL string — **zero new features, zero design changes, zero content changes, zero data changes, zero token changes**
- ❌ NOT touch any component styling, layout, copy, metadata text, or data files
- ❌ NOT modify `tailwind.config.ts`, logo files, or favicon files

| # | Bug (from audit) | File to edit | Change type |
|---|---|---|---|
| 1 | AR sitewide JSON-LD + `FloatingWhatsApp` duplicated on every Arabic page | `src/app/ar/layout.tsx` | Deletions (remove duplicate block + orphaned imports) |
| 2 | `homepageSchema()` hardcodes `url: "/"` → AR homepage schema points at English URL | `src/lib/schema.ts` | 1-line string fix |
| 3 | `offerCatalogSchema()` omits `/ar` prefix on Arabic blog-article schema | `src/lib/blog-schema.ts` | 2-line string fix |

**Golden rule from `.roo/rules/04-BUILD-SEQUENCING.md`:** implement ONE file at a time, run `npm run build`, verify, then move to the next. Never edit two of these files in the same pass.

---

## 2. Background — Why Fix #1 Works This Way

- `src/app/layout.tsx` (root layout) renders for **ALL routes**, including every `/ar/*` page. It already injects the **EN** sitewide schema (Organization + WebSite) and the global `<FloatingWhatsApp />` **once**.
- `src/app/ar/layout.tsx` is a **nested segment layout** inside the root layout. It currently injects the **AR** sitewide schema + a second `<FloatingWhatsApp />`. Because the root layout already output them, Arabic pages end up with **duplicate** Organization/WebSite JSON-LD **and two WhatsApp buttons**.
- The root layout is a **server component** and **cannot detect the `/ar` pathname server-side** without either `usePathname` (client-only) or `headers()` (forces dynamic rendering and kills static generation). Both are unacceptable here.
- **Chosen solution (zero-risk, zero-layout-architecture change):** keep the root layout's EN sitewide schema + single global WhatsApp button as the one sitewide source, and **delete** the duplicate AR block from `ar/layout.tsx`.

**Trade-off (documented, NOT part of this fix):** after deletion, AR per-page schemas still reference locale-prefixed entity `@id`s (`/ar#organization`, `/ar#website`). These become "dangling" reference targets (no matching `@id` is defined in the HTML anymore). This is **valid JSON-LD** (references may point anywhere) and does not cause validation errors — Google's Rich Results Test passes with unresolved `@id` refs. It is recorded as an **optional follow-up** below.

---

## 3. Fix #1 — Remove duplicate AR sitewide schema + second FloatingWhatsApp

**File:** `src/app/ar/layout.tsx`

### 3.1 Remove orphaned imports (no longer used after deletions)

**Before (line 4):**
```tsx
import { siteConfig } from "@/lib/site-config";
```
**After:** delete this line entirely.

**Before (line 7):**
```tsx
import FloatingWhatsApp from "@/components/sections/FloatingWhatsApp";
```
**After:** delete this line entirely.

> ⚠️ Verify first that `siteConfig` is not used anywhere else in this file (it is only used at line 90 for `sitewideSchema`). If another usage exists, do NOT delete the import — flag it. Implementation must confirm this before deleting.

### 3.2 Remove the AR sitewide schema destructure

**Before (line 90):**
```tsx
const { sitewideSchema } = siteConfig("ar");
```
**After:** delete this line entirely.

### 3.3 Remove the duplicate FloatingWhatsApp

**Before (lines 115-116):**
```tsx
      {/* Global floating WhatsApp button */}
      <FloatingWhatsApp />
```
**After:** delete both lines. The root layout's global `<FloatingWhatsApp />` (at `src/app/layout.tsx:192`) remains — exactly one WhatsApp button sitewide.

### 3.4 Remove the duplicate AR sitewide schema script block

**Before (lines 121-133):**
```tsx
      {/* ============================================================
         Sitewide JSON-LD Schema — Arabic (redundant with root layout)
         ============================================================ */}
      {sitewideSchema.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
```
**After:** delete this entire block. The root layout's sitewide schema block (`src/app/layout.tsx:230-242`) remains — exactly one Organization + WebSite sitewide.

### 3.5 Must NOT touch

Keep untouched in `ar/layout.tsx`:
- `ArabicDocumentAttributes` (RTL / lang setup)
- The `<html dir="rtl" lang="ar">` / body wrapper and `Header` / `Footer`
- Any metadata or content

---

## 4. Fix #2 — AR homepage schema must use the `/ar` URL

**File:** `src/lib/schema.ts` — `homepageSchema()` (lines 806-837)

The breadcrumb inside `homepageSchema` already branches correctly on line 831 (`slug: locale === "ar" ? "/ar" : "/"`), but the top-level `url` on line 819 is hardcoded to `"/"`, so the AR homepage `WebPage` schema resolves to the English URL.

### Before (line 819):
```ts
    url: "/",
```
### After (line 819):
```ts
    url: locale === "ar" ? "/ar" : "/",
```

**Why this is safe:** `webPageSchema()` (lines 174-190) computes `const lp = localePrefix(locale)` and builds `fullUrl = \`${BASE}${data.url}\``. Passing `"/ar"` yields `@id` and `url` = `https://www.dubaiapprovalconsultants.com/ar` for the AR homepage — matching the page's real canonical URL (`src/app/ar/page.tsx` sets canonical to `${SITE.url}/ar`). `isPartOf` / `about` already use `${BASE}${lp}/#website` / `#organization`, so nothing else changes.

**Verification anchor:** `homepageSchema` has exactly two call sites — `src/app/page.tsx:98` (EN, locale `"en"`) and `src/app/ar/page.tsx:63` (AR, locale `"ar"`). The AR call site already passes `"ar"`, so this one-line change flows through correctly. Implementation must confirm both call sites pass the right locale argument.

---

## 5. Fix #3 — Arabic blog OfferCatalog must use `/ar/services/*`

**File:** `src/lib/blog-schema.ts` — `offerCatalogSchema()` (lines 173-194)

The `lp` variable (line 174) and `isAr` (line 175) are already computed, and the `OfferCatalog` `@id` at line 182 already uses `${BASE}${lp}/#offer-catalog` correctly. But the per-item `@id` (line 187) and `url` (line 190) omit `${lp}`, so Arabic blog-article schema lists English service URLs.

### Before (lines 187 & 190):
```ts
          "@id": `${BASE}/services/${s.slug}`,
```
```ts
          url: `${BASE}/services/${s.slug}`,
```
### After (lines 187 & 190):
```ts
          "@id": `${BASE}${lp}/services/${s.slug}`,
```
```ts
          url: `${BASE}${lp}/services/${s.slug}`,
```

**Why this is safe:** `lp` is `""` for EN (output identical to today) and `"/ar"` for AR (output becomes `/ar/services/...`, matching the real AR service page URLs). `provider` at line 192 already uses `${BASE}${lp}/#organization`. No other lines change.

---

## 6. Execution Order & Verification Checklist

Implement strictly in this order — one file per pass, `npm run build` after each. **Do NOT combine fixes in one build cycle.**

### Pass 1 — Fix #2 (`src/lib/schema.ts`)
1. Apply the 1-line change at line 819.
2. Confirm `homepageSchema` call sites pass correct locale (`src/app/page.tsx:98` = `"en"`, `src/app/ar/page.tsx:63` = `"ar"`).
3. `npm run build` — must complete with no TypeScript errors.

### Pass 2 — Fix #3 (`src/lib/blog-schema.ts`)
1. Apply the 2-line change at lines 187 & 190.
2. `npm run build` — must complete with no TypeScript errors.

### Pass 3 — Fix #1 (`src/app/ar/layout.tsx`)
1. Before editing, confirm `siteConfig` is only referenced at line 90 and `FloatingWhatsApp` only at line 116 in this file (grep). If any other reference exists, stop and flag it.
2. Delete import line 4 (`siteConfig`) and line 7 (`FloatingWhatsApp`).
3. Delete line 90 (`const { sitewideSchema } = siteConfig("ar");`).
4. Delete lines 115-116 (`FloatingWhatsApp`).
5. Delete lines 121-133 (AR sitewide schema block).
6. `npm run build` — must complete with no TypeScript errors (this catches any accidentally-orphaned import).

### Post-fix runtime verification (manual / browser)
- [ ] Open any AR page (e.g. `https://localhost:3000/ar`, `/ar/approvals/...`, `/ar/guides/...`, `/ar/blog/...`) → exactly **ONE** WhatsApp floating button.
- [ ] Open an EN page → exactly **ONE** WhatsApp floating button (unchanged).
- [ ] View-source any AR page → exactly **ONE** `Organization` JSON-LD and **ONE** `WebSite` JSON-LD (from root layout), no duplicate.
- [ ] AR homepage source → `WebPage` schema `url` = `.../ar` and `@id` = `.../ar` (not `/`).
- [ ] AR blog article source → `OfferCatalog.itemListElement` entries have `@id`/`url` = `.../ar/services/{slug}`.
- [ ] EN blog article source → unchanged, `.../services/{slug}`.

### Scope guard (after all fixes)
- [ ] `git diff --stat` shows changes in **exactly 3 files**: `src/app/ar/layout.tsx`, `src/lib/schema.ts`, `src/lib/blog-schema.ts`.
- [ ] `git diff` review — every changed line is one of the above; no styling, copy, or data changes.

### Rich Results validation (recommended)
- [ ] Google Rich Results Test on the AR homepage and one AR blog article → no new errors introduced by these fixes (dangling `/ar#organization` / `/ar#website` refs are valid and not errors).

---

## 7. Rollback

Every fix is isolated and small. Rollback is a single command per file:
```
git checkout -- src/app/ar/layout.tsx
git checkout -- src/lib/schema.ts
git checkout -- src/lib/blog-schema.ts
```
Run `npm run build` after rollback to confirm the site returns to its pre-fix state.

---

## 8. Out of Scope (recorded, NOT implemented)

1. **Dangling `/ar` entity refs (Follow-up):** after Fix #1, AR per-page schema `@id` references (`/ar#organization`, `/ar#website`) no longer have a matching definition in the HTML. Valid JSON-LD, no validation errors — but a future improvement could keep the AR sitewide schema in the root layout keyed by locale (requires middleware or a client-side conditional) so AR pages self-define their entity. **Not part of this 3-fix plan.**
2. All 🟠 medium findings from the audit (dead `DEFAULT_SEO.ogImage`, non-deterministic `schemaDate()`, EN truncation/overflow, phone normalization, EN-only popup labels, hardcoded AR strings, hardcoded dates) — separate future tasks.

---

## 9. Approval Gate

The user (project owner) must approve this plan before any code changes. On approval, switch to **💻 Code mode** to implement Pass 1 → Pass 2 → Pass 3 exactly as specified.
