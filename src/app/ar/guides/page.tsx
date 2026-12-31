import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "أدلة التشطيب في دبي",
  description:
    "أدلة عملية عن تكاليف موافقات التشطيب والمستندات المطلوبة وقيود التجديد في دبي. اتصل بنا اليوم.",
  alternates: {
    canonical: "/ar/guides",
    languages: {
      "en-AE": "/guides",
      "ar-AE": "/ar/guides",
      "x-default": "/guides",
    },
  },
};

/** مركز المعرفة — هيكل المرحلة الأولى؛ تُبنى الأدلة التسعين في مرحلة المحتوى. */
export default function ArabicGuidesHubPage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="الأدلة" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        المركز — قاعدة المعرفة
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        أدلة التشطيب في دبي
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-[1.9] text-ink-body">
        أدلة عملية عن تكاليف موافقات التشطيب والمستندات المطلوبة وقيود التجديد عبر جهات
        ومطوري دبي.
      </p>
      <Link
        href="/ar"
        className="mt-6 inline-block text-sm font-medium text-link underline underline-offset-4"
      >
        العودة إلى الرئيسية
      </Link>
    </SheetFrame>
  );
}
