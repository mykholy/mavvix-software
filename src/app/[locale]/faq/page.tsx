import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { getDictionary } from "@/data/dictionary";
import { seoEntries } from "@/data/seo";
import { buildMetadata } from "@/lib/seo";
import { getFaqPageSchema } from "@/lib/schema";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.faq);
}

export default async function FAQPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd id={`mavvix-faq-schema-${locale}`} data={getFaqPageSchema(locale)} />
      <PageIntro title={dict.pages.faqTitle} text={dict.pages.faqText} eyebrow={dict.pages.eyebrows.faq} />
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FAQAccordion locale={locale} />
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
