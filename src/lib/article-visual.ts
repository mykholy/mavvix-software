import { existsSync } from "node:fs";
import { join } from "node:path";
import { serviceConversionBriefs, solutionConversionBriefs } from "@/data/conversion-briefs";
import { solutionVisuals } from "@/data/solution-visuals";
import type { Locale } from "@/lib/types";

const articleServiceBySlug: Record<string, string> = {
  "whatsapp-automation-for-small-businesses": "whatsapp-automation",
  "landing-page-for-meta-ads-egypt": "landing-pages",
  "crm-lead-follow-up-pipeline-small-team": "lead-management",
  "ai-customer-service-agent-knowledge-handoff": "ai-agent",
  "laravel-api-integration-acceptance-checklist": "laravel-api",
};

export function getArticleVisual(article: {
  slug: string; relatedSolution: string; relatedService?: string
}, locale: Locale) {
  const service = article.relatedService ?? articleServiceBySlug[article.slug];
  const visual = (service ? serviceConversionBriefs[service] : undefined)
    ?? solutionConversionBriefs[article.relatedSolution];
  const candidate = visual?.image;
  const localAsset = Boolean(candidate?.startsWith("/images/mavvix/")
    && existsSync(join(process.cwd(), "public", candidate.slice(1))));

  if (localAsset && candidate && visual) {
    return { src: candidate, alt: visual.alt[locale], illustrative: false };
  }

  const sector = solutionVisuals[article.relatedSolution];
  if (sector) {
    return { src: sector.src, alt: sector.alt[locale], illustrative: false };
  }
  return {
    src: "/visuals/editorial-library.svg",
    alt: locale === "ar"
      ? "مخطط تخطيط وإدارة عمليات الأعمال"
      : "Business software planning and integration illustration",
    illustrative: true,
  };
}
