import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageIntro } from "@/components/PageIntro";
import { legalContent } from "@/data/legal";
import { seoEntries } from "@/data/seo";
import { text } from "@/lib/i18n";
import { getDictionary } from "@/data/dictionary";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.privacyPolicy);
}

export default async function PrivacyPolicyPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const content = legalContent.privacy;
  const dict = getDictionary(locale);

  return (
    <>
      <PageIntro title={text(content.title, locale)} text={text(content.intro, locale)} eyebrow={dict.pages.eyebrows.legal} />
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-6 lg:px-8">
          {content.sections.map((section) => (
            <article key={section.title.en} className="rounded-xl border border-white/10 bg-white/[0.045] p-5">
              <h2 className="text-xl font-bold text-white">{text(section.title, locale)}</h2>
              <p className="mt-3 text-sm leading-8 text-slate-300">{text(section.body, locale)}</p>
            </article>
          ))}
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
