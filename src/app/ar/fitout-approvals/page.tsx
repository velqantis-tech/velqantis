import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import { SITE_LAST_UPDATED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "موافقات التشطيب في دبي",
  description:
    "خدمات موافقات التشطيب في دبي عبر بلدية دبي ودائرة دبي للتطوير والمطورين. خدمة باللغتين العربية والإنجليزية. اتصل بنا اليوم.",
  alternates: {
    canonical: "/ar/fitout-approvals",
    languages: {
      "en-AE": "/fitout-approvals",
      "ar-AE": "/ar/fitout-approvals",
      "x-default": "/fitout-approvals",
    },
  },
};

/** مركز الموافقات — هيكل المرحلة الأولى؛ يُستكمل المحتوى الكامل في مرحلة المحتوى. */
export default function ArabicApprovalsHubPage() {
  return (
    <SheetFrame id="sheet-01" number="01" title="الموافقات" lastUpdated={SITE_LAST_UPDATED}>
      <TechnicalLabel as="p" className="text-accent-primary">
        المركز — موافقات التشطيب
      </TechnicalLabel>
      <h1 className="mt-3 text-4xl font-bold text-ink-heading md:text-5xl">
        موافقات التشطيب في دبي
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-[1.9] text-ink-body">
        طلبات التصاريح عبر بلدية دبي ودائرة دبي للتطوير والمنظمات الحرة والمطورين — من
        إعداد المخططات والموافقات حتى الفحوصات وشهادة الإنجاز.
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
