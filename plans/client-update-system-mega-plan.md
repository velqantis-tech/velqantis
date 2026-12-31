# Client Automatic Update System — Mega Plan (Job Progress Tracker)

**Status:** Draft for approval — Architect mode
**Product:** Client job-tracking platform — admin posts job updates (status, photos, PDFs); clients follow progress in an iOS-style PWA with push notifications and email alerts.
**Stack:** Next.js 15 (App Router) · TypeScript strict · Tailwind CSS v4 · **Vercel** (hosting) · **Supabase** (Postgres, Auth, Storage, Realtime)
**Surfaces:** `app.[domain].com` (client PWA) · `admin.[domain].com` (admin panel) · root domain stays the marketing site.

---

## 0. Locked Decisions (from product discussion)

| # | Decision | Resolution |
|---|---|---|
| 1 | Notifications | **PWA Web Push** (via VAPID, no third party) + **email via Google Apps Script**. No WhatsApp notifications. |
| 2 | Login | Phone number as username with **fixed `+971` prefix** (always-visible country button), **4-character password (PIN-style)**. Magic link = recovery path only. |
| 3 | Uploads | **Admin-only.** Update photos/documents appear only when uploaded — no fixed placeholder fields. |
| 4 | Chat | No in-app chat. A **custom WhatsApp message button** (pre-filled, job-contextual) per job. |
| 5 | Languages | **English + Arabic** — language selector on the login screen and in Settings. |
| 6 | Subdomains | `app.` and `admin.` confirmed. |
| 7 | Session | **Persistent until manual logout.** No auto-logoff. |

---

## 1. Architecture Overview

**One codebase, two deployments** — a single Next.js 15 monorepo with shared packages, deployed twice on Vercel:

```mermaid
flowchart TD
    subgraph "Monorepo"
        PKG1[packages/ui-kit - iOS-style design system]
        PKG2[packages/supabase-clients - typed clients]
        PKG3[packages/types - shared TS types]
        APPAPP[apps/client-app - PWA]
        ADMAPP[apps/admin-app - panel]
    end
    subgraph "Vercel"
        DEP1[Deployment 1 - app.domain.com]
        DEP2[Deployment 2 - admin.domain.com]
    end
    APPAPP --> DEP1
    ADMAPP --> DEP2
    subgraph "Supabase Project"
        DB[(Postgres + RLS)]
        AUTHN[Auth - phone-username PIN]
        STOR[(Storage - job-images job-docs)]
        RT[Realtime - job updates]
    end
    DEP1 --> DB
    DEP1 --> AUTHN
    DEP1 --> STOR
    DEP1 --> RT
    DEP2 --> DB
    DEP2 --> AUTHN
    DEP2 --> STOR
    DEP2 -->|API route triggers| PUSH[Web Push - VAPID]
    DEP2 -->|API route calls| GAS[Apps Script webhook - email]
    PUSH --> PWA[Client PWA - service worker]
    GAS --> MAIL[Client email - EN AR templates]
```

**Why two deployments:** the client bundle never contains admin code (smaller attack surface + lighter PWA); the admin never ships PWA overhead; yet UI tokens, types, and Supabase clients are written once.

---

## 2. Auth Design — Simple but Protected

### 2.1 Client login (phone + 4-char PIN)

- **Username = phone number.** Fixed `+971` prefix rendered as a non-editable leading button in the input (always visible, `dir="ltr"` forced inside RTL). 9-digit local number field.
- **Password = 4 characters**, generated server-side when the admin creates the client, delivered by the admin (verbally/on the job file or via the welcome email).
- **Supabase Auth mapping (no SMS provider needed):** auth users are created with a synthetic email `{phone}@client.[domain]` and the PIN as password; the real phone lives in `user_metadata.phone` and the `clients` table. Client email (optional) is stored for magic-link recovery + notifications.
- **Session persistence:** Supabase session stored in `localStorage`, silent token refresh on app open/focus, **sign-out only on manual Logout or admin revocation**. No idle timers.
- **Magic link recovery:** if the client forgets the PIN and has an email on file, the admin taps *Send login link* → Supabase magic-link email → tapping opens the PWA logged in. Recovery only — never the primary login.
- **Brute-force defenses (mandatory):** rate limit on the auth endpoint (per IP + per phone), **5 failed attempts → 15-minute lock** recorded in a `login_attempts` table, admin-triggered PIN reset, generic error messages (never reveal whether phone or PIN was wrong).

### 2.2 Admin login (different, stronger)

- Strong password + **mandatory TOTP 2FA** (Supabase Auth MFA).
- Admin sessions: 12-hour expiry with re-auth, single admin roles table (`owner`, `manager`, `staff`), full audit log.

---

## 3. Data Model & Row-Level Security

```mermaid
erDiagram
    CLIENTS ||--o{ JOBS : owns
    JOBS ||--o{ JOB_UPDATES : has
    JOBS ||--o{ JOB_MILESTONES : tracks
    JOB_UPDATES ||--o{ UPDATE_ASSETS : contains
    CLIENTS ||--o{ PUSH_SUBSCRIPTIONS : registers
    JOB_UPDATES ||--o{ NOTIFICATION_LOG : triggers
    STAFF ||--o{ ADMIN_AUDIT_LOG : writes
```

| Table | Key columns | Notes |
|---|---|---|
| `clients` | id (uuid = auth uid), phone, name, email?, preferred_language, company?, status | Synthetic auth email mapping in §2.1 |
| `jobs` | id, client_id, service_type (approval / fitout / joinery / renovation), title, reference_no, area, status, current_milestone_id, created_at | One client → many jobs |
| `job_milestones` | id, job_id, position, label_en, label_ar, reached_at | Pipeline per service type (§4) |
| `job_updates` | id, job_id, body_en, body_ar, milestone_id?, status_changed_to?, created_by, created_at | Heart of the system |
| `update_assets` | id, update_id, kind (image/pdf), storage_path, file_name, size_bytes, sort_order | Appears in feed **only if rows exist** |
| `push_subscriptions` | id, client_id, endpoint, keys_p256dh, keys_auth, user_agent, created_at | One client → many devices |
| `notification_log` | id, update_id, channel (push/email), recipient, status (pending/sent/failed), error?, sent_at | Retry failed channels independently |
| `login_attempts` | id, phone, ip, success, created_at | Lockout logic source |
| `staff` | id (uuid = auth uid), name, role | Admin users |
| `admin_audit_log` | id, staff_id, action, entity_type, entity_id, meta, created_at | Who did what, when |

**Storage buckets (private, signed URLs only):** `job-images` (JPEG/WebP, server-side resized to 3 sizes on upload via API route) · `job-docs` (PDF only, max 25MB, MIME-verified before storage).

**RLS policies (enforced in the database):**
- `clients`: client can `SELECT`/`UPDATE` only their own row (language, email); admins all.
- `jobs`: client `SELECT` where `client_id = auth.uid()`; admins all.
- `job_updates` / `update_assets` / `job_milestones`: client `SELECT` via job ownership join; admins all.
- `push_subscriptions` / `notification_log`: client manages own subscriptions; admins read log.
- `login_attempts` / `staff` / `admin_audit_log`: admin-only.
- Storage: RLS on object paths `{client_id}/{job_id}/...` — client reads only their own prefixes.

---

## 4. Status Pipeline (per service type)

Milestone templates seeded per `service_type`, editable per job by the admin:

- **Authority approvals:** Job Started → Documents Submitted → Authority Review → Resubmission (if any) → Approved → Delivered
- **Fitout works / renovation / joinery:** Job Started → Design Approved → Execution → Snagging → Handover → Completed

The admin moves the job between milestones when posting an update (optional). Clients see the milestone tracker as a progress bar with the current stage highlighted.

---

## 5. Notification Pipeline (Web Push + Apps Script Email)

```mermaid
flowchart TD
    A[Admin posts update - admin.domain.com] --> B[Next.js API route POST /api/updates]
    B --> C[Insert job_updates + assets rows - Supabase]
    B --> D[notification_log rows pending push + email]
    C --> E[Fetch push_subscriptions for client]
    E --> F[web-push sendSignal - VAPID keys]
    F --> G{delivered?}
    G -- yes --> H[log sent]
    G -- no --> I[log failed - retryable]
    D --> J[Apps Script webhook - text/plain contract]
    J --> K[Styled email EN or AR per client language]
    J --> L[log sent or failed]
```

**Key design points (errorless operation):**
- **One write, two channels:** the update insert commits first; notification sends happen after commit and are individually logged — a failed email never blocks the push and vice versa.
- **Idempotency:** every notification row carries `update_id + channel + recipient` uniqueness; retries (manual from admin, or a scheduled Vercel Cron every 10 min for `failed` rows) never duplicate sends.
- **Web Push:** VAPID key pair in env vars; subscription registered by the PWA service worker after login + notification permission; payloads localized (`body_en`/`body_ar` chosen per client language). iOS requires Add-to-Home-Screen (onboarding screen handles this, §6.3).
- **Emails via Apps Script:** the same proven CORS contract as the marketing site (`Content-Type: text/plain;charset=utf-8`, JSON body, token, `{success:true}` response). Two branded HTML templates (100% inline CSS): *job-update* (client) with job title, update text, CTA button deep-linking `app.domain.com/jobs/{id}`, and *client-welcome* (credentials + install instructions). Team notification optional flag per update.

---

## 6. Client PWA Specification — iOS-grade

### 6.1 App shell
- `app.domain.com` — standalone PWA: manifest (`display: standalone`, theme color, icons 192/512 + maskable, iOS splash screens), service worker (push + offline shell cache).
- **Login screen always first** (unauthenticated gate). After login the session persists until manual logout (§2.1).
- **Bottom tab bar:** Home · Jobs · Notifications · Profile. Safe-area padding, `env(safe-area-inset-*)`, no zoom on input focus, dark mode.
- **Language:** EN/AR toggle on login screen + Settings; full RTL layout via CSS logical properties; per-tenant default from client record.

### 6.2 Screens
| Screen | Content |
|---|---|
| Login | App icon, phone input with fixed `+971` button, 4-char PIN (numeric keypad feel, dots), language toggle, "Add to Home Screen" hint |
| Home | Active jobs summary, latest update preview, milestone progress bar |
| Job detail | Header (title, reference, status chip), milestone progress bar, **update feed** (newest first): text EN/AR, photo grid (tap → pinch-zoom gallery), PDF chips (tap → in-app viewer), timestamps |
| Notifications | Push history (from `notification_log`), unread badge, tap → deep link to the update |
| Profile | Name, phone, email, language switch, notifications permission status with re-enable button, **Logout** |
| Onboarding | Animated Add-to-Home-Screen instructions (iOS + Android variants), notification permission priming |

### 6.3 Install & push onboarding (the activation step)
- After first login, if `standalone === false` → onboarding screen with animated install instructions; dismissible, re-shown from Notifications tab if push is not granted.
- Push permission requested **only after** the user taps "Enable notifications" (never cold on load — iOS punishes that).
- Push subscription is per-device; the profile screen shows delivery health and a re-subscribe button.

### 6.4 Design system
- Shared `ui-kit` package: iOS-style components (cards with large radii, segmented controls, skeleton loaders, spring-like CSS transitions, tab bar, toast). Montserrat/Roboto (EN) + Noto Sans Arabic (AR). Design tokens per the marketing site brand.
- Micro-interactions: pull-to-refresh on feeds, swipe-back navigation feel, haptic-style tap feedback, optimistic UI with rollback.

---

## 7. Admin Panel Specification — simple but fully functional

| Module | Capabilities |
|---|---|
| **Login** | Strong password + TOTP 2FA (mandatory setup on first login) |
| **Dashboard** | Active jobs, jobs by stage, recent updates, failed notifications queue |
| **Clients** | Create/edit/ deactivate client (phone unique, PIN auto-generated, optional email), resend credentials, **send magic login link**, reset PIN, revoke sessions |
| **Jobs** | Create job under a client, assign service type, edit milestones, archive |
| **Updates** | Post update: EN + AR text, attach multiple images + PDFs (drag-drop, progress bars), optionally advance milestone; feeds §5 pipeline on publish |
| **Notifications** | Delivery log with status filters, manual retry for failed rows |
| **Audit log** | Every admin action (client created, PIN reset, update posted…) |
| **Settings** | Team management (roles), milestone template editor, email template preview |

**Admin update composer flow:** select job → write EN/AR update → attach files (uploads direct to Supabase Storage with progress) → optionally select new milestone → Publish → API route commits + triggers notifications → toast confirms both channels.

---

## 8. Errorless-System Principles (engineering rules)

1. **Database as the source of truth** — every notification, retry, and session state lives in Postgres, never in memory or client state.
2. **RLS on everything** — no query path can cross client boundaries, even if the app has a bug.
3. **Idempotent notification sends** — uniqueness on `(update_id, channel, recipient)`; cron retries failed rows only.
4. **Server-side validation on every API route** (zod schemas) — never trust the client, in either app.
5. **Optimistic UI with rollback** — feeds feel instant; failures roll back with a toast, never a broken screen.
6. **Error boundaries + offline shell** — cached app shell loads offline; data errors show retry states, not blank screens.
7. **Signed URLs everywhere** — no public storage bucket, ever.
8. **Type-sharing via `packages/types`** — API, client, and admin cannot drift apart.
9. **Session revocation command** — admin can kill a client's sessions instantly (lost phone scenario).
10. **Observability** — Vercel logs + Supabase logs reviewed at every phase gate; failed-notification queue visible in admin.

---

## 9. Build Phases — Gated Sequence

| Phase | Deliverables | Gate |
|---|---|---|
| **0 Foundation** | Monorepo scaffold (pnpm workspaces), Supabase project + migrations, env wiring, shared packages skeleton | build clean, CI green |
| **1 Data & auth core** | All tables + RLS + storage buckets, client phone+PIN auth, lockout logic, admin TOTP 2FA, session persistence | auth flows pass manual test matrix (wrong PIN 5× → lock; manual logout only) |
| **2 Admin panel core** | Login, dashboard, clients CRUD, jobs CRUD, audit log | admin can create client + job end-to-end |
| **3 Update composer + assets** | Composer with image/PDF upload, resize pipeline, signed URLs, milestone advance | update with 5 photos + 2 PDFs renders in DB + storage |
| **4 Notification pipeline** | Web Push (VAPID + service worker), Apps Script email webhook, notification_log + retry cron | push received on Android + iOS (A2HS), email received EN + AR |
| **5 Client PWA** | Login, Home, Job detail feed, gallery, PDF viewer, Notifications, Profile, onboarding, EN/AR + RTL | full client journey on 360px phone + Lighthouse PWA checks |
| **6 Polish & hardening** | Micro-interactions, dark mode, offline shell, error boundaries, security review (RLS test matrix) | phase checklist + security sign-off |
| **7 Launch** | Vercel domains (`app.`, `admin.`), DNS/SSL, production envs, seed data cleanup | live smoke test on real devices (iPhone + Android) |

---

## 10. Verification Checklist (launch)

- [ ] Client: login with phone + PIN, session survives app close/reopen, manual logout only
- [ ] Lockout: 5 wrong PINs → locked 15 min; admin reset works; magic link opens app logged in
- [ ] Push: received on Android; received on iOS after A2HS; deep link opens the exact update
- [ ] Email: branded EN + AR emails delivered; failed sends appear in admin queue and retry without duplicates
- [ ] Assets: photos render in gallery, PDFs open in viewer, signed URLs expire, cross-client access denied (RLS tested)
- [ ] Admin: TOTP enforced, every action audited, client/session revocation instant
- [ ] Performance: PWA installable, offline shell loads, Lighthouse ≥ 95 on login + job feed
- [ ] Arabic: full RTL parity on every screen, language switch instant

---

## 11. Open Items — Inputs Needed Before Implementation

1. Real domain name (replaces `[domain]`), brand assets (app icon, splash colors)
2. Supabase project credentials + Vercel account access
3. Google account for Apps Script email sender + branded email assets (logo)
4. Admin staff list (names + roles) for seeding
5. Milestone templates confirmation per service type (§4 defaults)
6. Client email collection policy — email optional (magic-link recovery only when present)?
