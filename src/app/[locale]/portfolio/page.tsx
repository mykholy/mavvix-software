import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageIntro } from "@/components/PageIntro";
import { ProjectExperienceGallery } from "@/components/ProjectExperienceGallery";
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
      <PageIntro compact title={locale === "ar" ? "حلول رقمية تناسب نشاطك" : "Digital solutions for your industry"} text={locale === "ar" ? "اكتشف طرق تنظيم المبيعات والحجوزات والمتابعة وإدارة التشغيل في قطاعات مختلفة، واختر نقطة البداية الأنسب لشركتك." : "Explore practical workflows for bookings, sales, follow-up and operations across industries, then choose the right starting point for your business."} eyebrow={dict.pages.eyebrows.portfolio} locale={locale} />
      <ProjectExperienceGallery locale={locale} />
      <section className="section-pad bg-surface-secondary" aria-labelledby="industry-solutions-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="industry-solutions-title" className="mb-5 text-2xl font-black sm:text-3xl">{locale==="ar"?"حلول حسب القطاع":"Industry solutions"}</h2>
          <PortfolioFilter locale={locale} />
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
