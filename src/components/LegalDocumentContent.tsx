import { CTASection } from "@/components/CTASection";
import { CompanyDetails } from "@/components/CompanyDetails";
import { PageIntro } from "@/components/PageIntro";
import { getDictionary } from "@/data/dictionary";
import { text } from "@/lib/i18n";
import { LegalDocument, Locale } from "@/lib/types";

type LegalDocumentContentProps = {
  locale: Locale;
  content: LegalDocument;
};

export function LegalDocumentContent({ locale, content }: LegalDocumentContentProps) {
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
          <CompanyDetails locale={locale} />
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
