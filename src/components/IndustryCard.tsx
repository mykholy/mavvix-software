import { text } from "@/lib/i18n";
import { Industry, Locale } from "@/lib/types";

type IndustryCardProps = {
  industry: Industry;
  locale: Locale;
};

export function IndustryCard({ industry, locale }: IndustryCardProps) {
  return (
    <article className="brand-card p-5">
      <h3 className="text-lg font-bold text-[var(--foreground)]">{text(industry.title, locale)}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--ui-muted)]">{text(industry.description, locale)}</p>
    </article>
  );
}
