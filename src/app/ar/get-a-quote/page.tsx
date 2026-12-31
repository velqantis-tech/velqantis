import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { siteConfig } from "@/lib/site-config";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "اطلب عرض سعر مجاني",
  description:
    "اطلب عرض سعر مجاني لموافقات التشطيب أو أعمال التشطيب في دبي. شاركنا تفاصيل مساحتك ونطاق العمل لنعود إليك بخطة واضحة.",
  alternates: {
    canonical: "/ar/get-a-quote",
    languages: {
      "en-AE": "/get-a-quote",
      "ar-AE": "/ar/get-a-quote",
      "x-default": "/get-a-quote",
    },
  },
};

/** معرض عروض الأسعار — صفحة خدمة؛ يُبنى النموذج متعدد الخطوات في مرحلة التحويل. */
export default function ArabicGetAQuotePage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="عرض السعر" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        ابدأ مشروعك
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        اطلب عرض سعر مجاني
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-[1.9] text-ink-body">
        يُفتح هنا نموذج عروض الأسعار متعدد الخطوات. في الوقت الحالي، راسلنا على{" "}
        <a
          href={`mailto:${siteConfig.nap.email}`}
          className="text-link underline underline-offset-4"
        >
          {siteConfig.nap.email}
        </a>{" "}
        وأخبرنا عن مساحتك ونطاق العمل.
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
