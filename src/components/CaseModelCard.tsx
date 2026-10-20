import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Lightbulb, ArrowRightLeft } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { portfolioVisuals } from "@/data/portfolio-visuals";
import { text, localizePath } from "@/lib/i18n";
import type { CaseModel, Locale } from "@/lib/types";

export function CaseModelCard({model,locale}:{model:CaseModel;locale:Locale}) {
 const dict=getDictionary(locale);
 const ar=locale==="ar";
 const visual=portfolioVisuals[model.id];

 return <article id={model.id} className="brand-card scroll-mt-32 group flex min-w-0 flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-xl">
  <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
   {visual
    ? <Image src={visual.src} alt={visual.alt[locale]} fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" quality={80}/>
    : <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#071c34] to-[#1b588b] text-sm font-bold text-white">Mavvix Concept</div>}
   <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#041528]/75 to-transparent"/>
   <span className="absolute bottom-4 start-4 rounded-lg border border-white/25 bg-[#07172b]/85 px-3 py-2 text-[11px] font-bold text-white backdrop-blur-md">
    {ar?"حالة استخدام توضيحية":"Illustrative use case"}
   </span>
  </div>
  <div className="flex flex-1 flex-col p-6">
   <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--ui-link)]">{text(model.serviceType,locale)}</p>
   <h2 className="mt-3 text-xl font-black leading-9">{text(model.title,locale)}</h2>
   <div className="mt-5 rounded-xl bg-[var(--surface-secondary)] p-4">
    <div className="flex items-center gap-2 text-xs font-black"><ArrowRightLeft size={15} className="text-[var(--ui-link)]"/>{dict.common.problem}</div>
    <p className="mt-2 text-sm leading-7 text-[var(--ui-muted)]">{text(model.problem,locale)}</p>
   </div>
   <div className="mt-3 rounded-xl border border-[var(--card-border)] p-4">
    <div className="flex items-center gap-2 text-xs font-black"><Lightbulb size={15} className="text-[var(--ui-link)]"/>{ar?"فكرة الحل المقترح":"Proposed solution"}</div>
    <p className="mt-2 text-sm leading-7 text-[var(--ui-muted)]">{text(model.solution,locale)}</p>
   </div>
   <div className="mt-5 flex flex-wrap gap-2">
    {text(model.servicesUsed,locale).map(service=><span key={service} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--card-border)] bg-[var(--surface-secondary)] px-3 py-1.5 text-xs font-bold text-[var(--ui-muted)]"><Check size={12} className="text-[var(--ui-link)]"/>{service}</span>)}
   </div>
   <div className="mt-auto border-t border-[var(--card-border)] pt-5">
    <p className="text-xs leading-6 text-[var(--ui-muted)]">{ar?"صورة فوتوغرافية لتوضيح النشاط، وليست شاشة مشروع أو موقع عميل.":"Sector stock photo — not a Mavvix client screenshot or deployment."}</p>
    {visual?<a href={visual.source} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-[var(--ui-link)] hover:underline">{ar?"الصورة: ":"Photo: "}{visual.photographer} · Unsplash</a>:null}
    <Link href={localizePath(locale,"/contact")} className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[var(--ui-link)] hover:underline">{ar?"اطلب حلًا لنشاطك":"Discuss a solution for your business"}<ArrowUpRight size={16}/></Link>
   </div>
  </div>
 </article>;
}
