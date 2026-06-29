import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { CompanyDetails } from "@/components/CompanyDetails";
import { PageIntro } from "@/components/PageIntro";
import { SectionHeader } from "@/components/SectionHeader";
import { WhatWeDontPromise } from "@/components/WhatWeDontPromise";
import { BeforeWeStart } from "@/components/BeforeWeStart";
import { getDictionary } from "@/data/dictionary";
import { seoEntries } from "@/data/seo";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.about);
}

export default async function AboutPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  return (
    <>
      <PageIntro title={dict.pages.aboutTitle} text={dict.pages.aboutText} eyebrow={dict.pages.eyebrows.about} />
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeader
            title={dict.pages.aboutTeamTitle}
            text={dict.pages.aboutTeamText}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {dict.pages.aboutCapabilities.map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-white/[0.045] p-5 text-lg font-bold text-white">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad bg-surface-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CompanyDetails locale={locale} />
        </div>
      </section>
      <WhatWeDontPromise locale={locale} />
      <BeforeWeStart locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
