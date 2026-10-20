import { beforeWeStartItems } from "@/data/sections";
import { getDictionary } from "@/data/dictionary";
import type { Locale } from "@/lib/types";
export function BeforeWeStart({locale}:{locale:Locale}) {
 const dict=getDictionary(locale);
 return <section className="section-pad brand-soft"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
  <div className="brand-card grid gap-8 p-7 lg:grid-cols-[.9fr_1.1fr] lg:p-10">
   <div><p className="brand-eyebrow">{dict.before.eyebrow}</p><h2 className="brand-heading mt-4">{dict.before.title}</h2><p className="brand-body mt-4">{dict.before.text}</p></div>
   <div className="grid gap-3 sm:grid-cols-2">{beforeWeStartItems.map(item=><div key={item.en} className="rounded-xl border border-[var(--card-border)] bg-[var(--surface-secondary)] px-4 py-4 text-sm font-semibold">{item[locale]}</div>)}</div>
  </div>
 </div></section>;
}
