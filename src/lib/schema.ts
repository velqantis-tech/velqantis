import { BASE_URL, NAP } from "./constants";
import { siteConfig } from "./site-config";

/**
 * JSON-LD schema generators (rule 03).
 * - JSON-LD only; every page references the same Organization @id.
 * - NAP values flow from constants — byte-for-byte identical everywhere.
 * - Never fabricate ratings, reviews, or founding dates.
 */

export type JsonLd = Record<string, unknown>;

export function organizationSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/#organization`,
    name: siteConfig.brandName,
    legalName: NAP.legalName,
    url: BASE_URL,
    telephone: NAP.phone,
    email: NAP.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: NAP.address,
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    areaServed: { "@type": "City", name: "Dubai" },
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: siteConfig.brandName,
    url: BASE_URL,
    publisher: { "@id": `${BASE_URL}/#organization` },
    inLanguage: ["en", "ar"],
  };
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export function breadcrumbListSchema(items: BreadcrumbItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: `${BASE_URL}${entry.item}`,
    })),
  };
}

export interface ServiceSchemaInput {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}

export function serviceSchema(input: ServiceSchemaInput): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: `${BASE_URL}${input.path}`,
    provider: { "@id": `${BASE_URL}/#organization` },
    areaServed: { "@type": "City", name: "Dubai" },
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Answers must match the visible FAQ text word-for-word (rule 03 §1). */
export function faqPageSchema(faqs: FaqItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export interface HowToStep {
  name: string;
  text: string;
}

export function howToSchema(input: {
  name: string;
  description: string;
  steps: HowToStep[];
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: input.name,
    description: input.description,
    step: input.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

/** Serializes a schema stack for a page's <script type="application/ld+json">. */
export function jsonLdScript(schemas: JsonLd[]): string {
  return JSON.stringify(schemas);
}
