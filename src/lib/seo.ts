import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { Locale, SeoEntry } from "@/lib/types";

const ogLocale: Record<Locale, string> = {
  ar: "ar_EG",
  en: "en_US",
};

export function buildMetadata(locale: Locale, entry: SeoEntry): Metadata {
  const localizedPath = `/${locale}${entry.path}`;
  const alternatePath = entry.path;
  const ogImageUrl = `${siteConfig.url}/opengraph-image`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: entry.title[locale],
    description: entry.description[locale],
    keywords: entry.keywords,
    alternates: {
      canonical: localizedPath,
      languages: {
        ar: `/ar${alternatePath}`,
        en: `/en${alternatePath}`,
        "x-default": `/ar${alternatePath}`,
      },
    },
    openGraph: {
      title: entry.title[locale],
      description: entry.description[locale],
      url: localizedPath,
      siteName: siteConfig.name,
      locale: ogLocale[locale],
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: "Mavvix Software premium web systems and digital growth website",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title[locale],
      description: entry.description[locale],
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
