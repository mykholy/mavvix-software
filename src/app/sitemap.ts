import type { MetadataRoute } from "next";
import { seoEntries } from "@/data/seo";
import { siteConfig } from "@/lib/site";
import { locales } from "@/lib/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const uniquePaths = Array.from(new Set(Object.values(seoEntries).map((entry) => entry.path)));

  return uniquePaths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: {
          ar: `${siteConfig.url}/ar${path}`,
          en: `${siteConfig.url}/en${path}`,
        },
      },
    })),
  );
}
