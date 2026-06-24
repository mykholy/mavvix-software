import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BeforeWeStart } from "@/components/BeforeWeStart";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { IndustryCard } from "@/components/IndustryCard";
import { MetricsSection } from "@/components/MetricsSection";
import { PackageCard } from "@/components/PackageCard";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatWeDontPromise } from "@/components/WhatWeDontPromise";
import { CaseModelCard } from "@/components/CaseModelCard";
import { getDictionary } from "@/data/dictionary";
import { industries } from "@/data/sections";
import { packageGroups } from "@/data/packages";
import { caseModels } from "@/data/portfolio";
import { seoEntries } from "@/data/seo";
import { services } from "@/data/services";
import { localizePath, text } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.home);
}

export default async function HomePage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const featuredPlans = packageGroups.map((group) => group.plans.find((plan) => plan.isFeatured) ?? group.plans[0]);

  return (
    <>
      <Hero locale={locale} />

      <section className="section-pad bg-[#09101d]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title={dict.home.servicesTitle} text={dict.home.servicesText} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#070b12]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <SectionHeader title={dict.home.whyTitle} text={dict.home.whyText} />
          <div className="grid gap-3 sm:grid-cols-2">
            {dict.home.whyItems.map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-white/[0.045] p-4 text-sm font-semibold text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#09101d]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title={dict.home.industriesTitle} align="center" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <IndustryCard key={industry.title.en} industry={industry} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <MetricsSection locale={locale} />

      <section className="section-pad bg-[#09101d]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader title={dict.home.packagesTitle} text={dict.home.packagesText} />
            <Link href={localizePath(locale, "/packages")} className="inline-flex items-center gap-2 text-sm font-bold text-teal-200 hover:text-white">
              {dict.common.viewPackages}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredPlans.map((plan) => (
              <PackageCard key={plan.id} plan={plan} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#070b12]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title={dict.home.portfolioTitle} text={dict.home.portfolioText} />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {caseModels.slice(0, 4).map((model) => (
              <CaseModelCard key={model.id} model={model} locale={locale} />
            ))}
          </div>
          <Link href={localizePath(locale, "/portfolio")} className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-teal-200 hover:text-white">
            {text({ ar: "شاهد كل النماذج", en: "View all models" }, locale)}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <WhatWeDontPromise locale={locale} />
      <BeforeWeStart locale={locale} />

      <section className="section-pad bg-[#070b12]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title={dict.home.processTitle} align="center" />
          <div className="mt-10">
            <ProcessTimeline locale={locale} />
          </div>
        </div>
      </section>

      <CTASection locale={locale} />
    </>
  );
}
