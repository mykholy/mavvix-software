import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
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
      <PageIntro title={dict.pages.aboutTitle} text={dict.pages.aboutText} eyebrow="About Mavvix" />
      <section className="section-pad bg-[#09101d]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeader
            title={locale === "ar" ? "نشتغل كفريق يفهم التنفيذ والقرار التجاري" : "We work like a team that understands execution and business decisions"}
            text={
              locale === "ar"
                ? "الهدف ليس تسليم ملف أو صفحة فقط. الهدف أن يعرف العميل ماذا يبيع، كيف يظهر، كيف يستقبل lead، وكيف يقيس الخطوة التالية."
                : "The goal is not to hand off a file or a page only. The goal is to clarify what the client sells, how they appear, how they receive a lead, and how the next step is measured."
            }
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { ar: "Software thinking", en: "Software thinking" },
              { ar: "UX flow", en: "UX flow" },
              { ar: "Commercial copy", en: "Commercial copy" },
              { ar: "Tracking-ready CTAs", en: "Tracking-ready CTAs" },
              { ar: "Clear packages", en: "Clear packages" },
              { ar: "Scope before execution", en: "Scope before execution" },
            ].map((item) => (
              <div key={item.en} className="rounded-xl border border-white/10 bg-white/[0.045] p-5 text-lg font-bold text-white">
                {item[locale]}
              </div>
            ))}
          </div>
        </div>
      </section>
      <WhatWeDontPromise locale={locale} />
      <BeforeWeStart locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
