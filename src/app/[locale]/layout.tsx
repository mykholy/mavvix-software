import type { Metadata, Viewport } from "next";
import "../globals.css";
import { arabicFont, englishFont } from "@/lib/fonts";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { LeadAttribution } from "@/components/LeadAttribution";
import { TrackingBridge } from "@/components/TrackingBridge";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { seoEntries } from "@/data/seo";
import { getDirection } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { getSiteSchema } from "@/lib/schema";
import { locales } from "@/lib/types";
import { LocaleParams, resolveLocale } from "@/lib/route";

export const viewport: Viewport = {
  themeColor: "#081729",
  colorScheme: "light dark",
};

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: LocaleParams;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.home);
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const locale = await resolveLocale(params);
  const direction = getDirection(locale);

  return (
    <html className={arabicFont.variable + " " + englishFont.variable} lang={locale} dir={direction} suppressHydrationWarning>
      <head>
        <link rel="alternate" type="application/rss+xml" title="Mavvix Insights RSS" href="/feed.xml" />
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var v=localStorage.getItem("mavvix-theme");var t=v==="light"||v==="dark"?v:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;var m=matchMedia("(prefers-color-scheme: dark)");m.addEventListener("change",function(e){try{if(localStorage.getItem("mavvix-theme"))return;var next=e.matches?"dark":"light";document.documentElement.dataset.theme=next;document.documentElement.style.colorScheme=next;}catch(_){}});}catch(e){document.documentElement.dataset.theme="light";}})();` }} />
      </head>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <a className="skip-to-content" href="#main-content">{locale === "ar" ? "انتقل إلى المحتوى الرئيسي" : "Skip to main content"}</a>
        <JsonLd id="mavvix-site-schema" data={getSiteSchema(locale)} />
        <TrackingBridge />
        <LeadAttribution />
        <SiteAnalytics locale={locale} />
        <SiteHeader locale={locale} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer locale={locale} />
        <FloatingWhatsAppButton locale={locale} />
      </body>
    </html>
  );
}
