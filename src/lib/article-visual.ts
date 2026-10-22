import { existsSync } from "node:fs";
import { join } from "node:path";
import { serviceConversionBriefs, solutionConversionBriefs } from "@/data/conversion-briefs";
import type { Locale } from "@/lib/types";

const serviceCoverByGuide: Record<string, string> = {
  "whatsapp-automation-for-small-businesses": "whatsapp-automation",
  "landing-page-for-meta-ads-egypt": "landing-pages",
  "crm-lead-follow-up-pipeline-small-team": "lead-management",
  "ai-customer-service-agent-knowledge-handoff": "ai-agent",
  "laravel-api-integration-acceptance-checklist": "laravel-api",
};

export function getArticleVisual(article: {slug: string; relatedSolution: string}, locale: Locale) {
  const service = serviceCoverByGuide[article.slug];
  const visual = (service ? serviceConversionBriefs[service] : undefined) ?? solutionConversionBriefs[article.relatedSolution];
  const candidate = visual?.image;
  const hasLocalAsset = Boolean(candidate?.startsWith("/images/mavvix/") &&
    existsSync(join(process.cwd(), "public", candidate.slice(1))));

  return {
    src: hasLocalAsset && candidate ? candidate : "/visuals/editorial-library.svg",
    alt: hasLocalAsset && visual
      ? visual.alt[locale]
      : locale === "ar" ? "مخطط لتحليل قرارات تطوير أنظمة الأعمال" : "Illustration of business software planning and integration",
  };
}
