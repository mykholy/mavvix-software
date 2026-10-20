import { ArrowUpRight } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { text } from "@/lib/i18n";
import type { AddOn, Locale } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";
export function AddOnCard({addOn,locale}:{addOn:AddOn;locale:Locale}) {
 const dict=getDictionary(locale);
 return <article className="brand-card flex flex-col p-6">
  <h3 className="text-lg font-black">{text(addOn.title,locale)}</h3>
  <p className="brand-body mt-3 min-h-16 flex-1 text-sm">{text(addOn.description,locale)}</p>
  <TrackedWhatsAppLink locale={locale} intent="addons" source={"addon_"+text(addOn.title,"en").toLowerCase().replaceAll(" ","_")} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)] hover:underline">
   {dict.common.askPricing}<ArrowUpRight size={16}/>
  </TrackedWhatsAppLink>
 </article>;
}
