import type { Metadata } from "next";
import { Montserrat, Noto_Sans_Arabic, Roboto, Roboto_Mono } from "next/font/google";
import "../globals.css";
import { siteConfig } from "@/lib/site-config";
import { jsonLdScript, organizationSchema, websiteSchema } from "@/lib/schema";
import GridSpine from "@/components/editorial/GridSpine";
import Reveal from "@/components/editorial/Reveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

/* Fonts via next/font — same faces as EN; Arabic renders in Noto Sans Arabic
   via the font fallback chain in globals.css. */
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-montserrat",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roboto",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roboto-mono",
  display: "swap",
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteConfig.isPlaceholderDomain ? undefined : new URL(siteConfig.baseUrl),
  title: {
    default: `${siteConfig.brandNameAr} — شركة تشطيبات داخلية في دبي`,
    template: `%s | ${siteConfig.brandNameAr}`,
  },
  description:
    "موافقات التشطيب وأعمال التشطيب في دبي، الإمارات العربية المتحدة. خدمة باللغتين العربية والإنجليزية.",
};

/** Sitewide schema stack — same Organization entity as EN (rule 03 §1). */
const sitewideJsonLd = jsonLdScript([organizationSchema(), websiteSchema()]);

/** Arabic root layout — lang="ar" dir="rtl", 1:1 mirror of the EN tree. */
export default function ArabicRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${montserrat.variable} ${roboto.variable} ${robotoMono.variable} ${notoSansArabic.variable}`}
    >
      <body className="flex min-h-screen flex-col font-arabic">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: sitewideJsonLd }}
        />
        <Reveal />
        <GridSpine />
        <Header locale="ar" />
        <main className="relative z-10 flex-1">{children}</main>
        <Footer locale="ar" />
      </body>
    </html>
  );
}
