import { faqs } from "@/data/faqs";
import { text } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
export function FAQAccordion({locale}:{locale:Locale}) {
 return <div className="space-y-3">{faqs.map(faq=><details key={faq.question.en} className="brand-card group p-5">
  <summary className="cursor-pointer list-none text-base font-black marker:hidden">
   <span className="flex items-center justify-between gap-4">{text(faq.question,locale)}<span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--surface-deep)] text-[var(--ui-link)] transition-transform group-open:rotate-45" aria-hidden="true">+</span></span>
  </summary>
  <p className="brand-body mt-4 text-sm">{text(faq.answer,locale)}</p>
 </details>)}</div>;
}
