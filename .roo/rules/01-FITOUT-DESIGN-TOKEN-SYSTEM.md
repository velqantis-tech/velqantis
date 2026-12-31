# FITOUT DESIGN TOKEN SYSTEM — Colors, Typography, Spacing, Motion
# Location: .roo/rules/01-FITOUT-DESIGN-TOKEN-SYSTEM.md
# Applies to: ALL components, ALL pages, EN and AR
# Must be loaded after 00-FITOUT-PROJECT-MASTER-RULE.md

**CRITICAL:** Never use raw hex values in any component. Use Tailwind classes mapped to these tokens. Exceptions: logo components and custom icon set (locked internal colors).

> The palette below is a PROPOSAL pending real brand assets from the user. When brand
> assets arrive, update this table and `tailwind.config.ts` in the same task, then stop
> and verify nothing else changed.

---

## 1. COLOR PALETTE — CONFIRMED DIRECTION: GOLDEN & BLACK

Brand palette confirmed by the client: **Golden and Black**. Gold is the accent
and CTA colour; black carries structure, headings, and dark surfaces. Gold is
NEVER used for body text on light backgrounds (contrast); text links use the
dark-gold `link-gold` token.

### Brand Colors
| Token | Hex | Tailwind Class | Usage |
|---|---|---|---|
| `brand-gold` | `#C9A24B` | `bg-brand-gold` / `text-brand-gold` | Accents, dividers, premium highlights, milestone markers, rules |
| `brand-gold-deep` | `#A8842F` | `hover:bg-brand-gold-deep` | Gold hover / emphasis state |
| `brand-black` | `#0D0D0D` | `bg-brand-black` / `text-brand-black` | Headings, header/footer base, dark hero surfaces |
| `cta-gold` | `#D4AF37` | `bg-cta-gold` | Primary CTA buttons ONLY (always paired with black text) |
| `cta-gold-hover` | `#B8942E` | `hover:bg-cta-gold-hover` | CTA hover state |

### Neutral / Background Colors
| Token | Hex | Tailwind Class | Usage |
|---|---|---|---|
| `white` | `#FFFFFF` | `bg-white` | Page backgrounds, cards |
| `light-bg` | `#FAF7F0` (warm off-white) | `bg-light-bg` | Alternating sections |
| `card-bg` | `#F1EBDC` | `bg-card-bg` | Cards, icon backgrounds, callouts |
| `body-text` | `#2B2B28` | `text-body-text` | Body copy |
| `heading-text` | `#0D0D0D` | `text-heading-text` | Section headings (black) |
| `link-gold` | `#8A6D1F` | `text-link-gold` | Hyperlinks (dark gold — AA contrast on white) |
| `success-green` | `#2E9E5B` | `text-success-green` | Approved status, checkmarks |
| `border-light` | `#E5DFD0` | `border-border-light` | Borders, dividers, hairline gridlines |
| `dark-surface` | `#0D0D0D` | `bg-dark-surface` | Footer, dark hero sections, admin dashboard |

---

## 2. TYPOGRAPHY

### Font Stack
| Usage | Font | Weight | Notes |
|---|---|---|---|
| Headings H1–H3 (EN) | Montserrat | 700 | via `next/font` |
| Body (EN) | Roboto | 400 / 500 | via `next/font` |
| Arabic all text | Noto Sans Arabic | 400 / 500 / 700 | applied via `--font-noto-sans-arabic` on AR layout only |
| Codes/numbers | Roboto Mono | 400 / 500 | timelines, reference numbers |

### Type Scale
| Element | Tailwind Class | Size | Weight |
|---|---|---|---|
| H1 | `text-h1` | 2.5rem (40px) | 700 |
| H2 | `text-h2` | 2rem (32px) | 700 |
| H3 | `text-h3` | 1.5rem (24px) | 700 |
| H4 | `text-h4` | 1.25rem (20px) | 700 |
| Body large | `text-body-lg` | 1.125rem (18px) | 400 |
| Body default | `text-body` | 1rem (16px) | 400 |
| Body small | `text-body-sm` | 0.875rem (14px) | 400 |
| Caption | `text-caption` | 0.75rem (12px) | 500 |

Arabic body line-height: `leading-[1.9]` minimum (Arabic needs taller line boxes than Latin).

---

## 3. SPACING, RADII, SHADOWS

| Token | Value | Tailwind |
|---|---|---|
| Section padding mobile | `px-4 py-8` | 1rem / 2rem |
| Section padding desktop | `px-8 py-16` | 2rem / 4rem |
| Card padding | `p-6` | 1.5rem |
| Component gap | `gap-4` | 1rem |
| Radius sm/md/lg/xl | 4 / 8 / 12 / 16px | `rounded-sm` … `rounded-xl` |
| Shadow card | `0 2px 8px rgba(0,0,0,0.08)` | `shadow-card` |
| Shadow dropdown | `0 4px 16px rgba(0,0,0,0.12)` | `shadow-dropdown` |
| Shadow sticky | `0 2px 4px rgba(0,0,0,0.1)` | `shadow-sticky` |

---

## 4. MOTION TOKENS (for motion graphics system — see 06-FITOUT-MEDIA-MOTION-MASTER.md)

| Token | Value | Usage |
|---|---|---|
| `duration-fast` | 150ms | Hover states, taps |
| `duration-base` | 300ms | Step transitions, reveals |
| `duration-slow` | 600ms | Section reveals, scene staging |
| `ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Default |
| `ease-decelerate` | `cubic-bezier(0, 0, 0, 1)` | Entrances |
| `ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Micro-interactions, popups |

**Mandatory:** every animation is wrapped so `prefers-reduced-motion: reduce` disables it (show final state instantly). No motion may delay LCP or block interaction.

---

## 5. ICON SYSTEM (custom — LOCKED after Phase 1)

- Custom SVG icon set in `src/components/icons/` on a 24px grid, `strokeWidth={1.75}`, `currentColor`.
- Fitout vocabulary: trowel, paint roller, cabinet, wardrobe, desk, partition, drill, floor plan, hard hat, stamp, municipality, fire extinguisher, ducting, saw, villa, tower, shopfront, booth, clinic bed, salon chair, rack.
- `lucide-react` for generic UI icons only (arrows, check, menu, close).
- Logo + custom icons are LOCKED after Phase 1 — never modify geometry or colors.
