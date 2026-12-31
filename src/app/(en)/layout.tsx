import type { Metadata } from "next";
import { Montserrat, Noto_Sans_Arabic, Roboto, Roboto_Mono } from "next/font/google";
import "../globals.css";
import { siteConfig } from "@/lib/site-config";
import { jsonLdScript, organizationSchema, websiteSchema } from "@/lib/schema";
import GridSpine from "@/components/editorial/GridSpine";
import Reveal from "@/components/editorial/Reveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

/* Fonts via next/font — self-hosted, zero layout shift (rule 01 §2) */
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
    default: `${siteConfig.brandName} — Interior Fitout Company in Dubai`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Interior fitout approvals and fitout works in Dubai, United Arab Emirates. Bilingual website in English and Arabic.",
};

/** Sitewide schema stack: Organization (LocalBusiness) + WebSite (rule 03 §2). */
const sitewideJsonLd = jsonLdScript([organizationSchema(), websiteSchema()]);

/** English root layout — routes live at the root URLs (no /en/ prefix). */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${roboto.variable} ${robotoMono.variable} ${notoSansArabic.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: sitewideJsonLd }}
        />
        <Reveal />
        <GridSpine />
        <Header locale="en" />
        <main className="relative z-10 flex-1">{children}</main>
        <Footer locale="en" />
      </body>
    </html>
  );
}
