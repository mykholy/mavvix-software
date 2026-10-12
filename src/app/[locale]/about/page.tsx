import type { Metadata } from "next";
import Image from "next/image";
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
      <section className="border-b border-white/10 bg-[#091423] py-10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <figure>
            <Image src="/visuals/ai-team-concept.webp" alt={locale === "ar" ? "تصوير تخيلي لاجتماع مناقشة تنفيذ نظام" : "Concept photography illustrating a technical project discussion"} width={420} height={236} sizes="(max-width: 1024px) 100vw, 40vw" className="h-auto w-full rounded-2xl border border-white/10 shadow-2xl" />
            <figcaption className="mt-2 text-xs text-slate-500">{locale === "ar" ? "صورة توضيحية مولّدة رقميًا، وليست صورة موظفين أو مشروع عميل" : "AI-generated illustrative imagery, not Mavvix staff or a client project"}</figcaption>
          </figure>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-300">{locale === "ar" ? "الطريقة أهم من حجم الوعود" : "Process over promises"}</p>
            <h2 className="mt-4 text-2xl font-black leading-tight text-white sm:text-3xl">{locale === "ar" ? "نفهم التشغيل، نحدد النطاق، وبعدين ننفذ" : "Understand the workflow. Agree the scope. Deliver the work."}</h2>
            <p className="mt-5 text-base leading-8 text-slate-300">{locale === "ar" ? "نبدأ بمراجعة المشكلة والأنظمة الموجودة فعلاً. لو برنامج جاهز أو تكامل محدد يحل المطلوب، نوضح ده قبل اقتراح بناء منصة جديدة. الهدف تسليم يمكن لفريقك تشغيله وفهمه." : "We review the real problem and the tools already in place. If configuration or one targeted integration is more sensible than a replacement platform, we say so before proposing development."}</p>
          </div>
        </div>
      </section>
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
