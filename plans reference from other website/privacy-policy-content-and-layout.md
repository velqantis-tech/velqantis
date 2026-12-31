# Privacy Policy — Complete Content & Page Layout Reference

> **Purpose:** Single reference document containing the **complete English privacy policy content** and the **complete page layout specification** for `/privacy-policy`.
>
> **Canonical sources of truth (code):**
> - English content data: [`src/data/privacy.ts`](src/data/privacy.ts:21) — `privacyContent`
> - Arabic content data: [`src/data/privacy-ar.ts`](src/data/privacy-ar.ts:1) — `privacyContentAr`
> - Type definitions: [`src/types/privacy.ts`](src/types/privacy.ts:89) — `PrivacyContent`
> - Shared renderer: [`src/components/privacy/PrivacyPolicyPage.tsx`](src/components/privacy/PrivacyPolicyPage.tsx:46)
> - Sidebar TOC: [`src/components/privacy/PrivacySidebar.tsx`](src/components/privacy/PrivacySidebar.tsx:35)
> - Routes: [`src/app/privacy-policy/page.tsx`](src/app/privacy-policy/page.tsx:1) (EN), [`src/app/ar/privacy-policy/page.tsx`](src/app/ar/privacy-policy/page.tsx:1) (AR)
> - Schema generator: `privacyPageSchemaStack()` in [`src/lib/schema.ts`](src/lib/schema.ts:1)
>
> **This document is documentation only.** If it ever diverges from the code above, the code wins.

---

## Table of Contents

- [Part 1 — Page Layout Specification](#part-1--page-layout-specification)
- [Part 2 — Complete Content](#part-2--complete-content)
  - [2.1 Page Metadata](#21-page-metadata)
  - [2.2 Hero](#22-hero)
  - [2.3 Stats Strip](#23-stats-strip)
  - [2.4 Sections 1–16](#24-sections-116)
  - [2.5 FAQ Block (8 questions)](#25-faq-block-8-questions)
  - [2.6 Contact CTA](#26-contact-cta)
  - [2.7 Related Links Block](#27-related-links-block)
  - [2.8 Disclaimer](#28-disclaimer)
- [Part 3 — Structured Data (Schema)](#part-3--structured-data-schema)
- [Part 4 — Anchor IDs & Sidebar TOC](#part-4--anchor-ids--sidebar-toc)
- [Part 5 — Localization (Arabic) Notes](#part-5--localization-arabic-notes)

---

# Part 1 — Page Layout Specification

**Route:** `/privacy-policy` (EN) · `/ar/privacy-policy` (AR)
**Rendering:** Server component; shared across both locales by [`PrivacyPolicyPage.tsx`](src/components/privacy/PrivacyPolicyPage.tsx:46) via a `locale` prop (`"en"` | `"ar"`). The locale only changes the URL prefix; layout uses CSS logical properties so RTL flips automatically.
**Design rules:** Tailwind classes mapped to design tokens only (`bg-brand-blue`, `bg-light-bg`, `bg-card-bg`, `text-heading-text`, `text-body-text`, `text-link-blue`, `bg-cta-amber`, `border-border-light`). No raw hex. No inline styles.
**Icons:** `lucide-react` only, `size={20–24}`, `strokeWidth={1.75}`.

## Layout order (top → bottom)

| # | Block | Background | Container | Notes |
|---|---|---|---|---|
| 1 | Hero | `bg-brand-blue` | `max-w-4xl mx-auto` centered | Badge pill, H1, direct-answer paragraph, last-updated line |
| 2 | Stats strip | `bg-light-bg` | `max-w-6xl mx-auto` | 4 stat cards: `grid-cols-2 md:grid-cols-4` |
| 3 | Sidebar + 16 sections | `bg-white` | `max-w-6xl mx-auto` | `lg:grid lg:grid-cols-[18rem_1fr] lg:gap-10` |
| 4 | FAQ accordion | `bg-light-bg` | `max-w-6xl mx-auto`, content `lg:ps-[18rem]` | Aligned to content column, `max-w-3xl` |
| 5 | Contact CTA | `bg-brand-blue` | `max-w-3xl mx-auto` centered | 3 CTAs: Contact page, `tel:`, `wa.me` |
| 6 | Related links | `bg-white` | `max-w-6xl mx-auto` | `grid-cols-1 md:grid-cols-3` card links |

```mermaid
flowchart TD
  H["1 Hero - brand-blue<br/>badge + H1 + direct answer + last updated"]
  S["2 Stats strip - light-bg<br/>4 numbered cards"]
  M["3 Main - white<br/>sticky sidebar TOC + article with 16 sections"]
  F["4 FAQ - light-bg<br/>accordion, 8 questions"]
  C["5 Contact CTA - brand-blue<br/>Contact / Call / WhatsApp"]
  R["6 Related links - white<br/>3 internal trust cards"]

  H --> S --> M --> F --> C --> R
```

## 1. Hero

- `<section className="bg-brand-blue px-4 py-14 md:px-8 md:py-20">`
- Inner: `max-w-4xl mx-auto text-center`
- **Badge pill:** `inline-flex items-center gap-2 bg-white/10 text-white rounded-full px-4 py-1.5 mb-5`, leading icon `ShieldCheck` (18, 1.75), label in `text-caption font-medium uppercase tracking-wide`
- **H1:** `text-h1 font-montserrat text-white mb-4`
- **Direct-answer paragraph:** `text-body-lg text-white/90 max-w-2xl mx-auto leading-relaxed`
- **Last updated:** `mt-5 inline-flex items-center gap-2 text-body-sm text-white/70` with `CalendarClock` (16, 1.75); renders `{lastUpdatedLabel}: {lastUpdated}` → `Last updated: 2026-08-02`

## 2. Stats Strip

- `<section className="bg-light-bg">`, inner `max-w-6xl mx-auto px-4 py-8 md:px-8 md:py-10`
- Grid: `grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6`
- **Card:** `bg-white rounded-lg border border-border-light p-5 text-center shadow-card`
- Icon per index, fixed order: `[ShieldCheck, Lock, Clock, ScrollText]`, `size={24} strokeWidth={1.75} className="mx-auto mb-3 text-brand-blue"`
- Value: `text-h3 font-montserrat text-brand-blue mb-1` · Label: `text-caption text-body-text`

## 3. Sidebar + Content Column

- `<section className="bg-white">`, inner `max-w-6xl mx-auto px-4 py-12 md:px-8 md:py-16`
- Wrapper: `lg:grid lg:grid-cols-[18rem_1fr] lg:gap-10`
- **Sidebar** ([`PrivacySidebar.tsx`](src/components/privacy/PrivacySidebar.tsx:35)) — client component:
  - `<nav aria-label={sidebarAriaLabel}>` inside a wrapper with `lg:w-72 lg:shrink-0 lg:border-e lg:border-border-light lg:pe-6`
  - Sticky on desktop: `lg:sticky lg:top-24`, list `lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto`
  - Mobile: horizontal scrollable chip row `flex gap-2 overflow-x-auto pb-3`
  - Every item is a real `<a href="#{id}">`; active item gets `aria-current="true"` plus `bg-card-bg font-semibold text-brand-blue border-s-2 border-brand-blue`
  - Active section tracked with `IntersectionObserver`, `rootMargin: "-15% 0px -70% 0px"`
- **Article:** `<article className="min-w-0 mt-8 lg:mt-0">` containing one `<section>` per content section.

### Per-section renderer (`renderSection`)

Each section renders in this fixed internal order:

1. `<section id={id} aria-labelledby="{id}-heading" className="scroll-mt-28 border-b border-border-light py-10 first:pt-0 last:border-b-0">`
2. `<h2 id="{id}-heading" className="text-h3 font-montserrat text-heading-text mb-4">` — heading
3. **Callout** (if present): `bg-card-bg border-s-4 border-brand-blue rounded-md p-6 mb-6`; title `h3` in `text-body font-semibold text-brand-blue mb-2`; body `text-body-sm text-body-text leading-relaxed`
4. **Paragraphs**: `text-body text-body-text leading-relaxed mb-4`
5. **Lists**: optional intro paragraph `mb-2`, then `<ul className="list-disc ps-5 space-y-2">`, items `text-body text-body-text leading-relaxed`
6. **Table** (if present): caption line in `text-caption font-semibold text-heading-text uppercase tracking-wide mb-2`; table wrapped in `overflow-x-auto rounded-lg border border-border-light`; `thead tr` = `bg-light-bg`, `th scope="col"` = `px-4 py-3 text-caption font-semibold text-heading-text border-b border-border-light`; rows alternate `bg-white` / `bg-light-bg/50`, `td` = `px-4 py-3 text-body-sm text-body-text border-b border-border-light align-top`; then the disclaimer in `mt-2 text-caption text-body-text/70 italic`
7. **Inline links** (if present): `<ul className="space-y-2 mt-2">`; external links open in a new tab with `rel="noopener noreferrer"` and an `ExternalLink` icon; both variants use `text-body-sm font-medium text-link-blue hover:text-brand-blue`

## 4. FAQ Block

- `<section className="bg-light-bg" aria-labelledby="privacy-faq-heading">`, inner `max-w-6xl mx-auto px-4 py-12 md:px-8 md:py-16`, offset `lg:ps-[18rem] lg:gap-10`, content `max-w-3xl`
- `<h2 id="privacy-faq-heading" className="text-h2 font-montserrat text-heading-text mb-3">` then optional subtitle in `text-body-lg text-body-text`
- Accordion card: `bg-white rounded-lg border border-border-light p-6 shadow-card`
- Uses the shared `Accordion` UI component with `defaultOpenIndex={0}`, item ids `privacy-faq-{index}`
- **Rule:** accordion text must match the `FAQPage` JSON-LD verbatim.

## 5. Contact CTA

- `<section className="bg-brand-blue px-4 py-14 md:px-8 md:py-20">`, inner `max-w-3xl mx-auto text-center`
- H2 `text-h2 font-montserrat text-white mb-3`; body `text-body-lg text-white/90 leading-relaxed mb-8`
- Button row: `flex flex-wrap items-center justify-center gap-3`
  - Primary (Contact page): `bg-cta-amber text-brand-black hover:bg-cta-amber-hover`, base `px-6 py-3 text-body font-medium rounded-md`
  - Secondary (Call): `bg-white/10 text-white hover:bg-white/20`, `aria-label="{callCtaLabel} {phone}"`, `Phone` icon
  - Secondary (WhatsApp): same secondary styling, `target="_blank" rel="noopener noreferrer"`, `MessageCircle` icon, `aria-label={whatsappCtaLabel}`
- Foot line: `mt-6 text-body-sm text-white/70` → `{email} · {phone}` from `NAP`

## 6. Related Links Block

- `<section className="bg-white" aria-labelledby="privacy-related-heading">`, inner `max-w-6xl mx-auto px-4 py-12 md:px-8 md:py-16`
- Centered header block `mb-10`; H2 `id="privacy-related-heading"` in `text-h2 ... text-heading-text mb-3`; intro `text-body-lg text-body-text max-w-2xl mx-auto`
- Grid `grid grid-cols-1 md:grid-cols-3 gap-6`; each card `<Link>` with `bg-light-bg border border-border-light rounded-lg p-6 shadow-card hover:shadow-dropdown hover:border-brand-blue/40 transition-all duration-200`
- Card title `text-body font-semibold text-brand-blue group-hover:text-brand-blue-hover mb-2`; description `text-body-sm text-body-text leading-relaxed`

---

# Part 2 — Complete Content

## 2.1 Page Metadata

| Field | Value |
|---|---|
| `title` | Privacy Policy |
| `metaTitle` | Privacy Policy \| Wasleen Dubai Approval Consultants |
| `metaDescription` | Wasleen Approvals never sells or shares your data with third parties. 100% in-house processing under UAE PDPL. Read our full privacy policy or contact us today. |
| `ogTitle` | Privacy Policy \| Wasleen Dubai Approval Consultants |
| `ogDescription` | Wasleen Approvals never sells or shares your data with third parties. 100% in-house processing under UAE PDPL (Federal Decree-Law No. 45 of 2021). |
| Canonical (EN) | `https://www.dubaiapprovalconsultants.com/privacy-policy` |
| Canonical (AR) | `https://www.dubaiapprovalconsultants.com/ar/privacy-policy` |
| OG image | `/logos/og.jpg` |
| Breadcrumb label | Privacy Policy |
| Sidebar aria-label | Privacy policy sections |

## 2.2 Hero

| Field | Value |
|---|---|
| `badgeLabel` | Your Privacy Is Protected |
| `h1` | Privacy Policy |
| `lastUpdatedLabel` | Last updated |
| `lastUpdated` | 2026-08-02 |

**`directAnswer` (verbatim, self-contained — liftable by AI engines):**

> Wasleen Liminal Approval Consultants is committed to protecting your personal data. We collect only the information needed to deliver Dubai approval services, process it 100% in-house, and never sell, rent, or share your data with any third party. Your data is handled under the UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection (PDPL).

## 2.3 Stats Strip

| # | Value | Label |
|---|---|---|
| 1 | 0 | Third parties we share data with |
| 2 | 100% | In-house processing |
| 3 | 24h | Data-request response time |
| 4 | PDPL No. 45 / 2021 | UAE data-protection law |

## 2.4 Sections 1–16

### Section 1 — `introduction` · Introduction & Our Commitment

This Privacy Policy explains how Wasleen Liminal Approval Consultants (“Wasleen”, “we”, “us”, or “our”) collects, uses, stores, and protects your personal information when you visit our website or use our Dubai approval consultancy services.

Your trust is the foundation of our business. We process your personal data strictly in accordance with the UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (the “UAE PDPL”) and the relevant regulations of the Emirate of Dubai.

In plain terms: we collect only what we need to deliver your approval, we process it in-house, and we never sell or share your data with third parties. This document sets out exactly how we handle your information and what rights you hold.

---

### Section 2 — `who-we-are` · Who We Are

Wasleen Liminal Approval Consultants is a Dubai-based approvals consultancy. We are registered as an LLC – Single Owner under the laws of Dubai, hold an active DED trade license (License No. 1188577), and are a member of the Dubai Chamber of Commerce and Industry (Membership No. 486012).

Our registered office is at Office 401, Darwish Building, Al Qusais, Dubai, United Arab Emirates. We act as your registered consultant and liaison for approvals with government authorities including Dubai Municipality, DEWA, Dubai Civil Defense (DCD), Dubai Development Authority (DDA), and other regulatory bodies.

As the data controller for the purposes of the UAE PDPL, we are responsible for deciding how your personal data is collected and used. You can verify our trade license publicly through the official DET license verification portal.

**Links:**
- [External] Verify our DED trade license on the official DET portal → `https://app.invest.dubai.ae/search-license`
- [Internal] View our Business License & Regulatory Registration page → `/license`

---

### Section 3 — `information-we-collect` · Information We Collect

We collect the minimum personal information required to deliver the approval or consultancy service you request. We do not collect sensitive data unless it is strictly necessary for a specific government approval and you have given your explicit consent.

The table below summarises the categories of information we may collect, why we collect them, and how long we keep them.

**Table A — Information We Collect** (`information-we-collect-table`)

| Data Category | Examples | Purpose | Retention |
|---|---|---|---|
| Identity & contact details | Full name, Emirates ID, passport number, nationality, phone number, email address | Client identification, communications, and government submission requirements | Until 2 years after project completion |
| Project & property details | Property ownership documents, tenancy contract, trade licence, plot and title deed details | Preparing and submitting approval applications to the relevant authorities | Until 2 years after project completion |
| Technical documents | Architectural drawings, structural plans, MEP drawings, specifications | Submitting drawings and technical files to authorities such as Dubai Municipality and DCD | Until 2 years after project completion |
| Payment & transaction data | Billing details, quotations, invoices, payment status | Invoicing, accounting, and tax compliance | 7 years (UAE accounting requirements) |
| Communications | Email and WhatsApp messages, call records, enquiry form submissions | Responding to enquiries and maintaining a service record | Until 2 years after last contact |

*Disclaimer rendered beneath the table (see [2.8](#28-disclaimer)).*

---

### Section 4 — `how-we-collect-information` · How We Collect Information

We collect personal information only through legitimate and lawful means, and always with your knowledge. Specifically, we collect data:

- Directly from you — when you contact us by phone, WhatsApp, email, or the enquiry form on this website.
- From documents you provide — when you share ownership documents, contracts, drawings, or identification as part of an approval application.
- From our service delivery — when we correspond with you about an ongoing approval and record project updates.
- Automatically via our website — limited, pseudonymous technical data through cookies and analytics (see Section 8).

---

### Section 5 — `how-we-use-your-information` · How We Use Your Information

We use your personal data only for the purposes for which it was collected, and never for unrelated commercial purposes. The table below sets out each purpose, the data we rely on, and the lawful basis under the UAE PDPL.

**Table B — How We Use Your Information & Legal Basis** (`how-we-use-information-table`)

| Purpose | Data Used | Legal Basis |
|---|---|---|
| Delivering your requested approval service | Identity, project & property details, technical documents | Performance of a contract (you are our client) |
| Complying with government authority requirements | Identity documents, property ownership, technical drawings | Legal obligation & explicit consent for authority submissions |
| Communicating with you about your project | Contact details, communications | Legitimate interest & contract performance |
| Invoicing and record-keeping | Payment & transaction data | Legal obligation (UAE accounting law) |
| Website analytics & improvement | Pseudonymous technical data | Legitimate interest (aggregated, not personal) |

*Disclaimer rendered beneath the table (see [2.8](#28-disclaimer)).*

---

### Section 6 — `no-third-party-sharing` · No Third-Party Sharing Policy

> **Sidebar label override:** `No Third-Party Sharing Policy` (same as heading)

This is our firm and permanent commitment: Wasleen never sells, rents, trades, leases, or shares your personal information with any third party for marketing, advertising, or any commercial purpose.

Your data is used only within our own internal processes to deliver the service you requested. There are no data brokers, no affiliate marketers, and no commercial list rentals in our business model — and there never will be.

**Callout — title: “Our commitment to you”**

> We do not sell, rent, trade, lease, or share your personal information with any third party for marketing, advertising, or any commercial purpose. Your data is used only within our own internal processes to deliver the requested service. The only disclosures are (a) to the government or regulatory authorities required to deliver your approval — always with your authorization and only the minimum documents needed — and (b) where disclosure is mandated by UAE law or a court order.

---

### Section 7 — `sharing-with-government-authorities` · Sharing With Government Authorities

Approvals consultancy inherently requires submitting client documents to government authorities in Dubai and the UAE to deliver the service. This is authorized disclosure to the authorities necessary to provide the requested service — it is not third-party sharing in any commercial sense.

When we submit documents on your behalf, we share only the minimum information each authority requires for your specific application. Depending on your project, the relevant authority may include Dubai Municipality, DEWA, Dubai Civil Defense (DCD), the Dubai Development Authority (DDA), RERA, or other regulatory bodies.

Each submission is made with your authorization as part of the service we have been engaged to deliver. We never submit your documents to an authority you have not approved, and we never use your documents for any purpose other than your own approval.

**List intro:** Common authorities we may submit documents to, depending on the project:

- Dubai Municipality (DM) — building permits, completion certificates, NOCs
- DEWA — power and water connections and NOCs
- Dubai Civil Defense (DCD) — fire and safety approvals
- Dubai Development Authority (DDA) — Dubai South projects
- Other regulators as required for your specific approval type

---

### Section 8 — `cookies-analytics` · Cookies, Analytics & Automated Data

Our website uses cookies and analytics tools to understand how visitors use the site and to improve your experience. We use Google Analytics and Google Tag Manager, configured to collect aggregated, pseudonymous data — we do not combine this technical data with your personal identity.

We do not use cookies to build advertising profiles, and we do not share browsing data with third-party advertising networks.

**List intro:** The technical data we collect automatically includes:

- Browser type, device type, and operating system
- Pages visited, time on page, and referring website
- Approximate geographic location (country/city level only)
- Language preference and basic session information

---

### Section 9 — `data-security` · Data Security & Storage

We apply appropriate technical and organizational measures to protect your personal data against unauthorized access, loss, alteration, or disclosure. Access to client data is restricted to staff who need it to deliver the service, and we follow secure handling practices for both digital files and physical documents.

Your data is processed and stored within the United Arab Emirates. We do not transfer personal data outside the UAE as part of our routine operations.

---

### Section 10 — `data-retention` · Data Retention

We keep personal data only for as long as necessary to fulfil the purpose for which it was collected, and to comply with UAE legal and accounting obligations. When data is no longer needed, it is securely deleted or anonymized.

**List intro:** Our retention schedule in summary:

- Project files (identity, property, technical documents): 2 years after project completion
- Payment and invoice records: 7 years (UAE accounting law)
- Enquiry and communication records: 2 years after last contact
- Website analytics: as defined by our analytics retention settings

---

### Section 11 — `your-rights` · Your Rights Under UAE PDPL

Under the UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection (PDPL), you have specific rights over the personal data we hold about you. We respect these rights fully and will respond to any valid request within the timeframes set by law.

**List intro:** Your rights include:

- The right to be informed about how your data is processed (this policy).
- The right of access to the personal data we hold about you.
- The right to request correction of inaccurate or incomplete data.
- The right to request deletion of your data where permitted by law.
- The right to object to or restrict certain processing.
- The right to withdraw consent where processing relies on consent.
- The right to data portability where applicable.

---

### Section 12 — `childrens-privacy` · Children's Privacy

Our services are directed at businesses, property owners, and adults managing construction or fit-out approvals. We do not knowingly collect personal information from children under the age of 18. If you believe a child has provided us with personal data, please contact us and we will delete it promptly.

---

### Section 13 — `third-party-links` · Third-Party Links

Our website may contain links to external websites, including official government portals such as u.ae. These external sites are outside our control and have their own privacy policies. We are not responsible for the privacy practices or content of third-party websites, and we encourage you to review their policies before providing any personal data.

**Links:**
- [External] Official UAE government portal — u.ae → `https://u.ae`

---

### Section 14 — `changes-to-this-policy` · Changes to This Policy

We may update this Privacy Policy from time to time to reflect changes in our practices, the law, or our services. When we make material changes, we will update the “Last updated” date at the top of this page and, where appropriate, notify you by email or through our website.

We encourage you to review this page periodically to stay informed about how we protect your information. Material changes apply from the date they are published on this page.

---

### Section 15 — `contact-us` · Contact Us & Data Protection Officer

If you have any questions about this Privacy Policy, or if you wish to exercise any of your data protection rights, please contact our team. We aim to respond to all data-related requests within 24 hours during business days.

**Links:**
- Email approvals@wasleen.com → `mailto:approvals@wasleen.com`
- Call +971 56 764 8220 → `tel:+971567648220`
- [External] Message us on WhatsApp → `https://wa.me/971567648220`
- Contact Wasleen Approvals → `/contact-us`

---

### Section 16 — `consent` · Consent & How to Withdraw

By engaging our services and providing your personal information, you consent to the collection and processing described in this Privacy Policy. Where we rely on consent for a specific processing activity, you may withdraw that consent at any time.

To withdraw consent or request any change to how your data is handled, contact us using the details in Section 15. Withdrawal of consent does not affect the lawfulness of processing that took place before withdrawal, and certain legal or contractual data may still need to be retained.

---

## 2.5 FAQ Block (8 questions)

| Field | Value |
|---|---|
| `faqTitle` | Privacy Policy FAQs |
| `faqSubtitle` | Answers to the questions clients ask most about how we handle their data. |

**Q1. Does Wasleen Approvals share my personal information with third parties?**
No. Wasleen never sells, rents, trades, leases, or shares your personal information with any third party for marketing, advertising, or any commercial purpose. Your data is processed 100% in-house and used only to deliver the service you requested.

**Q2. What personal information does Wasleen collect?**
We collect only the minimum information needed to deliver your approval: identity and contact details, property and project details, technical documents such as drawings, and payment data for invoicing. We never collect more than the service requires.

**Q3. Which government authorities see my documents, and why?**
To deliver an approval, we may submit your documents to the relevant Dubai authorities such as Dubai Municipality, DEWA, Dubai Civil Defense (DCD), or the Dubai Development Authority (DDA). This authorized disclosure is made only with your consent and only the minimum documents each authority requires are shared.

**Q4. How does Wasleen protect my personal data?**
We apply appropriate technical and organizational measures to prevent unauthorized access, loss, or disclosure. Access to client data is restricted to staff who need it to deliver the service, and your data is processed and stored within the United Arab Emirates.

**Q5. What are my data protection rights under UAE PDPL?**
Under UAE Federal Decree-Law No. 45 of 2021 (PDPL), you have the right to be informed, to access your data, to request correction, deletion, or restriction, to withdraw consent, and to data portability where applicable. We respond to all valid requests within legal timeframes.

**Q6. How long does Wasleen retain my personal data?**
We keep personal data only for as long as needed to deliver the service and meet legal obligations: project files for 2 years after completion, and payment records for 7 years under UAE accounting law. Data is securely deleted or anonymized once no longer needed.

**Q7. How can I request access to, correction, or deletion of my data?**
Email us at approvals@wasleen.com, call +971 56 764 8220, or message us on WhatsApp with your request. We acknowledge data requests within 24 hours during business days and respond fully within the timeframes set by UAE law.

**Q8. How can I contact Wasleen's data protection team?**
You can reach our data protection team by email at approvals@wasleen.com, by phone at +971 56 764 8220, or through the Contact Us page. Our registered office is at Office 401, Darwish Building, Al Qusais, Dubai.

## 2.6 Contact CTA

| Field | Value |
|---|---|
| `contactTitle` | Questions About Your Data? |
| `contactBody` | Our team is ready to help with any privacy question or data request. We respond to all data-related enquiries within 24 hours during business days. |
| `contactCtaLabel` | Contact Us |
| `callCtaLabel` | Call Now |
| `whatsappCtaLabel` | WhatsApp Us |
| `whatsappMessage` | Hello Wasleen Liminal Approval Consultants, I have a question about your privacy policy and how you handle my personal data. |

CTA targets: `/contact-us` (locale-prefixed), `tel:+971567648220`, `https://wa.me/971567648220?text=<url-encoded whatsappMessage>`. NAP foot line: `approvals@wasleen.com · +971567648220`.

## 2.7 Related Links Block

| Field | Value |
|---|---|
| `relatedTitle` | More About Wasleen |
| `relatedIntro` | Explore how we operate and how to reach us for your next Dubai approval project. |

| Card | href | Description |
|---|---|---|
| Business License & Regulatory Registration | `/license` | Verify our DED trade license and DCCI membership publicly. |
| Contact Wasleen Approvals | `/contact-us` | Reach our team for a free consultation on your approval. |
| About Us | `/about-us` | Learn about our company, our team, and how we work. |

## 2.8 Disclaimer

> Regulations may change. This policy reflects our current practices and may be updated to remain compliant with UAE law.

Rendered beneath every data table in `text-caption text-body-text/70 italic`.

---

# Part 3 — Structured Data (Schema)

Generated by `privacyPageSchemaStack()` in [`src/lib/schema.ts`](src/lib/schema.ts:1) and injected by the route pages.

| Node | Source | Notes |
|---|---|---|
| `PrivacyPolicy` (WebPage subtype) | `url`, `title`, `description`, `dateModified` | `dateModified` must equal `lastUpdated` (`2026-08-02`) |
| `BreadcrumbList` | Home → Privacy Policy | 2 items; AR variant uses `/ar/privacy-policy` |
| `FAQPage` | `content.faqs` (8 items) | Answer text must match the accordion verbatim |
| `Organization` / `WebSite` | Sitewide (root layout) | **Never duplicated on this page** — injected once globally |

**Locale rule:** the AR page passes `"/ar/privacy-policy"` as the `url`, so every URL and `@id` in the AR graph carries the `/ar` prefix. Never emit a locale-less URL from a schema generator.

**Parity rules:**
- `dateModified` = visible `lastUpdated` — byte-for-byte.
- FAQ JSON-LD text = visible accordion text — word-for-word.
- NAP in Section 15 and the Contact CTA comes from [`NAP`](src/lib/constants.ts:15), never a literal.

---

# Part 4 — Anchor IDs & Sidebar TOC

Sidebar items are generated from `sections` as `{ id, label: sidebarLabel ?? heading }`. Section anchors double as deep-link targets (`/privacy-policy#your-rights`).

| # | Anchor ID | Sidebar label |
|---|---|---|
| 1 | `introduction` | Introduction & Our Commitment |
| 2 | `who-we-are` | Who We Are |
| 3 | `information-we-collect` | Information We Collect |
| 4 | `how-we-collect-information` | How We Collect Information |
| 5 | `how-we-use-your-information` | How We Use Your Information |
| 6 | `no-third-party-sharing` | No Third-Party Sharing Policy |
| 7 | `sharing-with-government-authorities` | Sharing With Government Authorities |
| 8 | `cookies-analytics` | Cookies, Analytics & Automated Data |
| 9 | `data-security` | Data Security & Storage |
| 10 | `data-retention` | Data Retention |
| 11 | `your-rights` | Your Rights Under UAE PDPL |
| 12 | `childrens-privacy` | Children's Privacy |
| 13 | `third-party-links` | Third-Party Links |
| 14 | `changes-to-this-policy` | Changes to This Policy |
| 15 | `contact-us` | Contact Us & Data Protection Officer |
| 16 | `consent` | Consent & How to Withdraw |

Each heading also gets a companion id `{id}-heading` used by `aria-labelledby`, and each section uses `scroll-mt-28` to clear the sticky header.

---

# Part 5 — Localization (Arabic) Notes

- Arabic content lives in [`src/data/privacy-ar.ts`](src/data/privacy-ar.ts:1) as `privacyContentAr` and is rendered by the same [`PrivacyPolicyPage.tsx`](src/components/privacy/PrivacyPolicyPage.tsx:46) with `locale="ar"`.
- The Arabic document is **native, context-appropriate copy, not a word-for-word translation**, but must preserve **1:1 structural parity** (same 16 section ids, same table shapes, same 8 FAQ slots) so hreflang and schema parity hold.
- RTL is handled entirely by CSS logical properties (`ps-`, `pe-`, `border-s-`, `border-e-`, `text-start`) — no `if (locale === "ar")` layout branches anywhere.
- Locale only affects the URL prefix: `prefix = locale === "ar" ? "/ar" : ""`, applied to `/contact-us`, `/license`, and `/about-us` links plus the canonical and hreflang set.
- Values that must stay identical across locales: `lastUpdated`, phone, email, WhatsApp number, license number, retention periods.
