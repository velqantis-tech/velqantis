import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "مشاريع التشطيب في دبي",
  description:
    "دراسات حالة مجهَّلة الهوية لمشاريع التشطيب والتجديد في دبي — النطاق والمدة الزمنية ومسار الموافقة لكل مشروع. اتصل بنا اليوم.",
  alternates: {
    canonical: "/ar/projects",
    languages: {
      "en-AE": "/projects",
      "ar-AE": "/ar/projects",
      "x-default": "/projects",
    },
  },
};

/** مركز المشاريع — هيكل المرحلة الأولى؛ تُبنى دراسات الحالة في مرحلة المحتوى. */
export default function ArabicProjectsHubPage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="المشاريع" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        المركز — دراسات الحالة
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        مشاريع التشطيب في دبي
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-[1.9] text-ink-body">
        دراسات حالة مجهَّلة الهوية توضح النطاق والمدة الزمنية ومسار الموافقة الذي سلكه كل
        مشروع.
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
