import type { MetadataRoute } from "next";
import { seoEntries } from "@/data/seo";
import { insights } from "@/data/insights";
import { solutionGuides } from "@/data/solutions";
import { servicePages } from "@/data/services";
import { gulfMarkets } from "@/data/gulf-markets";
import { siteConfig } from "@/lib/site";
import { locales } from "@/lib/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = Object.values(seoEntries).map((entry) => entry.path);
  const articlePaths = insights.map((article) => "/insights/" + article.slug);
  const solutionPaths = solutionGuides.map((solution) => "/solutions/" + solution.slug);
  const servicePaths = servicePages.map((service) => service.href);
  const marketPaths = ["/markets", ...gulfMarkets.map((market) => "/markets/" + market.slug)];
  const uniquePaths = Array.from(new Set([...staticPaths, "/offers", "/demos/lead-flow", "/demos/ai-agent", ...servicePaths, ...articlePaths,...solutionPaths,...marketPaths]));
  const articleDates = new Map(insights.map((article)=>["/insights/"+article.slug,article.date]));
  // Date reflects the actual first publication of these regional guides.
  const marketDates = new Map([...marketPaths.map((path) => [path, "2026-11-05"] as const), ["", "2026-11-05"] as const]);
  return uniquePaths.flatMap(path=>locales.map(locale=>({
    url: siteConfig.url + "/" + locale + path,
    lastModified: new Date((articleDates.get(path) ?? marketDates.get(path) ?? (path === "/demos/ai-agent" ? "2026-10-25" : path === "/about" || path === "/portfolio" || path === "/insights" || path === "/partners" || path === "/solutions" || path === "" || path === "/demos/lead-flow" || solutionPaths.includes(path) || servicePaths.includes(path) ? "2026-10-23" : "2026-10-12")) + "T00:00:00Z"),
    changeFrequency: articleDates.has(path) ? "yearly" as const : "monthly" as const,
    priority: path === "" ? 1 : path === "/insights" || path === "/solutions" ? 0.9 : articleDates.has(path) ? 0.7 : 0.8,
    alternates: {
      languages: {
        ar: siteConfig.url + "/ar" + path,
        en: siteConfig.url + "/en" + path,
        "x-default": siteConfig.url + "/ar" + path,
      }
    }
  })));
}
