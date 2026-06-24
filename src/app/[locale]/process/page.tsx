import type { Metadata } from "next";
import { BeforeWeStart } from "@/components/BeforeWeStart";
import { CTASection } from "@/components/CTASection";
import { PageIntro } from "@/components/PageIntro";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { getDictionary } from "@/data/dictionary";
import { seoEntries } from "@/data/seo";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.process);
}

export default async function ProcessPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  return (
    <>
      <PageIntro title={dict.pages.processTitle} text={dict.pages.processText} eyebrow={dict.pages.eyebrows.process} />
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProcessTimeline locale={locale} />
        </div>
      </section>
      <BeforeWeStart locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
