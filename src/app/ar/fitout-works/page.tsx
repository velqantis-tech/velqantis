import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "أعمال التشطيب في دبي",
  description:
    "أعمال تشطيب وتجديد الشقق والفلل والمكاتب في دبي، منفذة وفق المخططات المعتمدة. خدمة بالعربية والإنجليزية. اطلب عرض سعر مجاني.",
  alternates: {
    canonical: "/ar/fitout-works",
    languages: {
      "en-AE": "/fitout-works",
      "ar-AE": "/ar/fitout-works",
      "x-default": "/fitout-works",
    },
  },
};

/** مركز أعمال التشطيب — هيكل المرحلة الأولى؛ يُستكمل المحتوى الكامل في مرحلة المحتوى. */
export default function ArabicWorksHubPage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="أعمال التشطيب" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        المركز — أعمال التشطيب
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        أعمال التشطيب في دبي
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-[1.9] text-ink-body">
        أعمال تشطيب وتجديد للشقق والفلل والمكاتب والوحدات التجارية في دبي — نجارة وقواطع
        وتشطيبات تُنفَّذ في الموقع.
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
