import type { Metadata, Viewport } from "next";
import "../globals.css";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/SiteHeader";
import { TrackingBridge } from "@/components/TrackingBridge";
import { seoEntries } from "@/data/seo";
import { getDirection } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { getSiteSchema } from "@/lib/schema";
import { locales } from "@/lib/types";
import { LocaleParams, resolveLocale } from "@/lib/route";

export const viewport: Viewport = {
  themeColor: "#070b12",
  colorScheme: "dark",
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
    <html lang={locale} dir={direction}>
      <body className="min-h-dvh bg-surface-primary text-slate-50 antialiased">
        <JsonLd id="mavvix-site-schema" data={getSiteSchema(locale)} />
        <TrackingBridge />
        <SiteHeader locale={locale} />
        <main>{children}</main>
        <Footer locale={locale} />
        <FloatingWhatsAppButton locale={locale} />
      </body>
    </html>
  );
}
