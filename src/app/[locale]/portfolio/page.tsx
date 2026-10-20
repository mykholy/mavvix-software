import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageIntro } from "@/components/PageIntro";
import { PortfolioFilter } from "@/components/PortfolioFilter";
import { getDictionary } from "@/data/dictionary";
import { seoEntries } from "@/data/seo";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.portfolio);
}

export default async function PortfolioPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  return (
    <>
      <PageIntro title={locale === "ar" ? "نماذج حلول مصممة لاحتياجات الأنشطة المختلفة" : "Industry solutions — illustrated with real photography"} text={locale === "ar" ? "تصفّح أمثلة عملية لما يمكن بناؤه، مع صور فوتوغرافية مرخّصة لكل قطاع. الأمثلة تصوّرات للحل وليست مشاريع عملاء حقيقية." : "Explore practical concepts for business workflows, with licensed photography that illustrates each industry. Concepts are not deployed client work."} eyebrow={dict.pages.eyebrows.portfolio} locale={locale} />
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioFilter locale={locale} />
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
