import { faqs } from "@/data/faqs";
import { text } from "@/lib/i18n";
import { Locale } from "@/lib/types";

type FAQAccordionProps = {
  locale: Locale;
};

export function FAQAccordion({ locale }: FAQAccordionProps) {
  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <details key={faq.question.en} className="group rounded-xl border border-white/10 bg-white/[0.045] p-5">
          <summary className="cursor-pointer list-none text-base font-bold text-white marker:hidden">
            <span className="flex items-center justify-between gap-4">
              {text(faq.question, locale)}
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-teal-200 transition group-open:rotate-45">
                +
              </span>
            </span>
          </summary>
          <p className="mt-4 text-sm leading-7 text-slate-300">{text(faq.answer, locale)}</p>
        </details>
      ))}
    </div>
  );
}
