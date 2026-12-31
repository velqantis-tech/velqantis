import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "مناطق الخدمة في دبي",
  description:
    "موافقات وأعمال التشطيب في مناطق دبي — الخليج التجاري ومرسى دبي وأبراج بحيرات جميرا وغيرها. اتصل بنا اليوم.",
  alternates: {
    canonical: "/ar/areas",
    languages: {
      "en-AE": "/areas",
      "ar-AE": "/ar/areas",
      "x-default": "/areas",
    },
  },
};

/** مركز المناطق — هيكل المرحلة الأولى؛ تُبنى صفحات المناطق الخمس عشرة في مرحلة المحتوى. */
export default function ArabicAreasHubPage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="المناطق" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        المركز — مناطق الخدمة
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        مناطق الخدمة في دبي
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-[1.9] text-ink-body">
        موافقات وأعمال تشطيب في مجتمعات دبي، مع بيان متطلبات الجهات والمطورين السارية في
        كل منطقة.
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
