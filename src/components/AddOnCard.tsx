import { ArrowUpRight } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { text } from "@/lib/i18n";
import { AddOn, Locale } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

type AddOnCardProps = {
  addOn: AddOn;
  locale: Locale;
};

export function AddOnCard({ addOn, locale }: AddOnCardProps) {
  const dict = getDictionary(locale);

  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.045] p-5">
      <h3 className="text-lg font-bold text-white">{text(addOn.title, locale)}</h3>
      <p className="mt-3 min-h-16 text-sm leading-7 text-slate-300">{text(addOn.description, locale)}</p>
      <TrackedWhatsAppLink
        locale={locale}
        intent="addons"
        source={`addon_${text(addOn.title, "en").toLowerCase().replaceAll(" ", "_")}`}
        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-200 hover:text-white"
      >
        {dict.common.askPricing}
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </TrackedWhatsAppLink>
    </article>
  );
}
