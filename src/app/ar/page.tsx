import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/editorial/SheetFrame";
import SheetIndexRail from "@/components/editorial/SheetIndexRail";
import JurisdictionTicker from "@/components/editorial/JurisdictionTicker";
import TechnicalLabel from "@/components/editorial/TechnicalLabel";
import DossierSwitcher from "@/components/signatures/DossierSwitcher";
import RedlineLoupe from "@/components/signatures/RedlineLoupe";
import ApprovalPath from "@/components/signatures/ApprovalPath";
import { siteConfig } from "@/lib/site-config";
import { SITE_LAST_UPDATED } from "@/lib/constants";
import { AUTHORITIES_AR } from "@/data/authorities-ar";

export const metadata: Metadata = {
  alternates: {
    canonical: "/ar",
    languages: {
      "en-AE": "/",
      "ar-AE": "/ar",
      "x-default": "/",
    },
  },
};

const SHEETS = [
  { id: "sheet-01", number: "01", label: "الرئيسية" },
  { id: "sheet-02", number: "02", label: "الجهات" },
  { id: "sheet-03", number: "03", label: "المخطط والموقع" },
  { id: "sheet-04", number: "04", label: "مسار الموافقة" },
  { id: "sheet-05", number: "05", label: "ابدأ" },
];

/** الأحرف المختصرة للجهات تبقى لاتينية في كلتا اللغتين (خطة التحرير §6.6). */
const AUTHORITIES = ["DM", "DCD", "DDA", "Trakhees", "Emaar", "Nakheel"];

const PHASES_AR = [
  {
    title: "الفكرة",
    text: "يُمسَح الموقع ويُرسَم نطاق التشطيب — المخططات والقطاعات وتوزيعات الخدمات، تجهيزاً للجهات المختصة.",
  },
  {
    title: "تقديم الطلب للجهة",
    text: "تُقدَّم حزمة المخططات والموافقات ووثائق المقاول إلى الجهة المختصة وتُسدَّد الرسوم المقررة.",
  },
  {
    title: "الرد على الملاحظات",
    text: "إذا وضعت الجهة ملاحظات، تُعدَّل المخططات ويُعاد تقديمها حتى صدور التصريح.",
  },
  {
    title: "فحص الموقع",
    text: "تؤكد الفحوصات تطابق الأعمال في الموقع مع المخططات المعتمدة، بما في ذلك متطلبات السلامة.",
  },
  {
    title: "شهادة الإنجاز",
    text: "تُعتمد الموافقات النهائية وتُصدر شهادة الإنجاز لتسليم المساحة.",
  },
];

/**
 * الصفحة الرئيسية العربية — مرآة 1:1 للنسخة الإنجليزية بخمس أوراق.
 * النصوص مكتوبة أصلاً بالعربية وليست ترجمة حرفية.
 * NOTE: Arabic copy pending native-speaker review before launch.
 */
export default function ArabicHomePage() {
  return (
    <>
      <SheetIndexRail items={SHEETS} />

      {/* SH-01 — لوحة البطل */}
      <SheetFrame id="sheet-01" number="01" title="الرئيسية" lastUpdated={SITE_LAST_UPDATED}>
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <TechnicalLabel as="p" className="text-accent-primary">
              تشطيب داخلي — دبي، الإمارات
            </TechnicalLabel>
            <h1
              id="sheet-01-title"
              className="mt-4 text-4xl font-bold leading-tight text-ink-heading md:text-6xl"
            >
              موافقات التشطيب وأعمال التشطيب في دبي
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-[1.9] text-ink-body">
              تتولى {siteConfig.brandNameAr} مشاريع التشطيب من أول تصريح حتى التسليم النهائي —
              موافقات مرسومة وفق متطلبات الجهات، وأعمال منفذة وفق المخططات. خدمة باللغتين
              العربية والإنجليزية.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/ar/get-a-quote"
                className="bg-accent-cta px-6 py-3 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-accent-cta-hover"
              >
                اطلب عرض سعر مجاني
              </Link>
              <Link
                href="/ar/fitout-approvals"
                className="border border-ink-primary px-6 py-3 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-surface-card"
              >
                استعرض الموافقات
              </Link>
            </div>
          </div>

          {/* بيانات تقنية — الأعمدة 10–12، الأعمدة 8–9 فاردة عمداً */}
          <div className="md:col-span-3 md:col-start-10">
            <ul className="space-y-2 border-s border-rule-hairline ps-4">
              <li>
                <TechnicalLabel>دبي، الإمارات العربية المتحدة</TechnicalLabel>
              </li>
              <li>
                <TechnicalLabel>موافقات + أعمال</TechnicalLabel>
              </li>
              <li>
                <TechnicalLabel>خدمة بالعربية والإنجليزية</TechnicalLabel>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <JurisdictionTicker
            label="الجهات"
            ariaLabel="جهات الموافقة"
            items={AUTHORITIES.map((label) => ({ label, href: "/ar/fitout-approvals" }))}
          />
        </div>
      </SheetFrame>

      {/* SH-02 — ملف الجهات (DossierSwitcher) */}
      <SheetFrame
        id="sheet-02"
        number="02"
        title="الجهات"
        lastUpdated={SITE_LAST_UPDATED}
        tone="alt"
      >
        <div className="mb-8 max-w-2xl">
          <TechnicalLabel as="p" className="text-accent-primary">
            02 / الاختصاصات
          </TechnicalLabel>
          <h2 className="mt-3 text-2xl font-bold text-ink-heading md:text-3xl">
            ست جهات، ومسار موافقة واحد
          </h2>
          <p className="mt-3 leading-[1.9] text-ink-body">
            كل مشروع تشطيب في دبي يخضع لجهات محددة. بدّل بينها لمعرفة المخططات والموافقات
            والفحوصات التي تتطلبها كل جهة.
          </p>
        </div>
        <DossierSwitcher
          authorities={AUTHORITIES_AR}
          labels={{
            tablistLabel: "جهات الموافقة",
            specSheet: "ورقة المتطلبات",
            drawings: "المخططات",
            nocs: "موافقات الجهات (NOC)",
            submission: "التقديم",
            inspections: "الفحوصات",
            disclaimer: "تنبيه: تُؤكد المتطلبات لكل مشروع عند مراجعة الطلب.",
          }}
        />
      </SheetFrame>

      {/* SH-03 — من المخطط إلى الواقع (RedlineLoupe) */}
      <SheetFrame
        id="sheet-03"
        number="03"
        title="المخطط والموقع"
        lastUpdated={SITE_LAST_UPDATED}
      >
        <div className="mb-8 max-w-2xl" data-reveal>
          <TechnicalLabel as="p" className="text-accent-primary">
            03 / من المخطط إلى الواقع
          </TechnicalLabel>
          <h2 className="mt-3 text-2xl font-bold text-ink-heading md:text-3xl">
            مخططات معتمدة، منفذة في الموقع
          </h2>
          <p className="mt-3 leading-[1.9] text-ink-body">
            اسحب المسطرة لمقارنة المخطط الفني بالنتيجة المنفذة. ستُستبدل هذه اللوحة المؤقتة
            بصور مشاريع حقيقية عند توفرها.
          </p>
        </div>
        <div data-reveal>
          <RedlineLoupe
            labels={{
              drawingLabel: "المخطط الفني",
              photoLabel: "صورة الموقع",
              ariaLabel:
                "مرحلة المقارنة — اسحب لإظهار المخطط الفني أسفل صورة الموقع",
            }}
          />
        </div>
      </SheetFrame>

      {/* SH-04 — مسار الموافقة الأفقي (ApprovalPath) */}
      <SheetFrame
        id="sheet-04"
        number="04"
        title="مسار الموافقة"
        lastUpdated={SITE_LAST_UPDATED}
        tone="alt"
      >
        <div className="mb-8 max-w-2xl">
          <TechnicalLabel as="p" className="text-accent-primary">
            04 / المسار
          </TechnicalLabel>
          <h2 className="mt-3 text-2xl font-bold text-ink-heading md:text-3xl">
            من الفكرة إلى شهادة الإنجاز
          </h2>
          <p className="mt-3 leading-[1.9] text-ink-body">
            خمس مراحل تنقل مشروع التشطيب من أول مخطط إلى التسليم النهائي.
          </p>
        </div>
        <ApprovalPath phases={PHASES_AR} phaseLabel="مرحلة" />
      </SheetFrame>

      {/* SH-05 — الختام */}
      <SheetFrame
        id="sheet-05"
        number="05"
        title="ابدأ"
        lastUpdated={SITE_LAST_UPDATED}
        tone="dark"
      >
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <TechnicalLabel as="p" className="text-accent-primary">
              ابدأ مشروعك
            </TechnicalLabel>
            <h2 className="mt-3 text-3xl font-bold text-surface-base md:text-4xl">
              أخبرنا عن المساحة التي تخطط لتشطيبها
            </h2>
            <p className="mt-4 max-w-xl leading-[1.9] text-surface-alt">
              شاركنا تفاصيل مساحتك ونطاق العمل — نراجع مسار الموافقة ونعود إليك بخطة واضحة.
            </p>
            <nav aria-label="مواضيع ذات صلة" className="mt-6">
              <ul className="space-y-2 text-sm text-surface-alt">
                <li>
                  لمعرفة خدمات الموافقات عبر كل الجهات، تصفح{" "}
                  <Link
                    href="/ar/fitout-approvals"
                    className="text-accent-primary underline underline-offset-4"
                  >
                    مركز موافقات التشطيب
                  </Link>
                  .
                </li>
                <li>
                  ولأعمال التنفيذ نفسها، تغطي{" "}
                  <Link
                    href="/ar/fitout-works"
                    className="text-accent-primary underline underline-offset-4"
                  >
                    خدمات أعمال التشطيب
                  </Link>{" "}
                  التنفيذ من المسح حتى التسليم.
                </li>
              </ul>
            </nav>
          </div>
          <div className="flex items-start md:col-span-4 md:justify-end">
            <Link
              href="/ar/get-a-quote"
              className="bg-accent-cta px-6 py-3 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-accent-cta-hover"
            >
              اطلب عرض سعر مجاني
            </Link>
          </div>
        </div>
      </SheetFrame>
    </>
  );
}
