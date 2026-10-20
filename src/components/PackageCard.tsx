import { ArrowUpRight, CheckCircle2, Clock3, XCircle } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { text } from "@/lib/i18n";
import type { Locale, PackagePlan } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";
export function PackageCard({plan,locale}:{plan:PackagePlan;locale:Locale}) {
 const dict=getDictionary(locale);
 return <article className={"brand-card relative flex h-full flex-col p-6 "+(plan.isFeatured?"ring-2 ring-blue-600":"")}>
  {plan.isFeatured?<span className="absolute end-5 top-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-black text-white">{dict.common.mostPopular}</span>:null}
  <h3 className="pe-24 text-xl font-black">{text(plan.title,locale)}</h3>
  <p className="brand-body mt-3 text-sm">{text(plan.description,locale)}</p>
  <p className="mt-5 text-2xl font-black">{text(plan.price,locale)}</p>
  <div className="mt-4 flex items-start gap-2 rounded-xl bg-[var(--surface-secondary)] p-3 text-sm text-[var(--ui-muted)]"><Clock3 size={17} className="mt-1 shrink-0 text-blue-600"/>{text(plan.timeline,locale)}</div>
  <PackageItems title={dict.common.included} items={text(plan.included,locale)} check/>
  <PackageItems title={dict.common.excluded} items={text(plan.excluded,locale)}/>
  <PackageItems title={dict.common.requiredFromClient} items={text(plan.requiredFromClient,locale)} check/>
  <TrackedWhatsAppLink locale={locale} intent={plan.whatsappIntent} source={"package_"+plan.id} className="brand-button mt-auto w-full">{dict.common.talkWhatsapp}<ArrowUpRight size={16}/></TrackedWhatsAppLink>
 </article>;
}
function PackageItems({title,items,check=false}:{title:string;items:string[];check?:boolean}) {
 return <div className="mt-6"><h4 className="text-sm font-black">{title}</h4><ul className="mt-3 space-y-2.5">{items.map(item=><li key={item} className="flex gap-2 text-xs leading-6 text-[var(--ui-muted)]">{check?<CheckCircle2 size={15} className="mt-1 shrink-0 text-blue-600"/>:<XCircle size={15} className="mt-1 shrink-0 text-[var(--ui-muted)]"/>}{item}</li>)}</ul></div>;
}
