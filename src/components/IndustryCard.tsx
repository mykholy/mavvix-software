import { text } from "@/lib/i18n";
import { Industry, Locale } from "@/lib/types";

type IndustryCardProps = {
  industry: Industry;
  locale: Locale;
};

export function IndustryCard({ industry, locale }: IndustryCardProps) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.045] p-5">
      <h3 className="text-lg font-bold text-white">{text(industry.title, locale)}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{text(industry.description, locale)}</p>
    </article>
  );
}
