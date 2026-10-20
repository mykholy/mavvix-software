import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { Locale, SeoEntry } from "@/lib/types";

const ogLocale: Record<Locale, string> = {
  ar: "ar_EG",
  en: "en_US",
};

export function buildMetadata(locale: Locale, entry: SeoEntry): Metadata {
  const localizedPath = `/${locale}${entry.path}`;
  const alternatePath = entry.path;
  const canonicalUrl = absoluteUrl(localizedPath);
  const ogImageUrl = absoluteUrl(siteConfig.defaultOgImagePath);

  return {
    metadataBase: new URL(siteConfig.url),
    verification: {
      ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
    },
    title: entry.title[locale],
    description: entry.description[locale],
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "technology",
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [{ url: absoluteUrl(siteConfig.logoPath), type: "image/svg+xml" }],
      shortcut: [absoluteUrl(siteConfig.logoPath)],
    },
    keywords: entry.keywords ?? siteConfig.defaultKeywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ar: absoluteUrl(`/ar${alternatePath}`),
        en: absoluteUrl(`/en${alternatePath}`),
        "x-default": absoluteUrl(`/ar${alternatePath}`),
      },
    },
    openGraph: {
      title: entry.title[locale],
      description: entry.description[locale],
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: ogLocale[locale],
      alternateLocale: Object.entries(ogLocale)
        .filter(([supportedLocale]) => supportedLocale !== locale)
        .map(([, openGraphLocale]) => openGraphLocale),
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: locale === "ar" ? "مافكس للبرمجيات - أنظمة ومواقع وحلول رقمية للشركات" : "Mavvix Software - web systems and digital solutions for businesses",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title[locale],
      description: entry.description[locale],
      images: [ogImageUrl],
    },
    robots: siteConfig.defaultRobots,
  };
}
