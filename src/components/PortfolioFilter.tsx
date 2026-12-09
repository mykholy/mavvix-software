"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowUpRight } from "lucide-react";
import { localizePath } from "@/lib/i18n";
import { caseModels, portfolioFilters } from "@/data/portfolio";
import { Locale } from "@/lib/types";
import { trackEvent } from "@/lib/tracking";
import { CaseModelCard } from "@/components/CaseModelCard";

function normalize(value:string) {
 return value.normalize("NFKD").replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/ـ/g,"").toLocaleLowerCase().trim();
}
export function PortfolioFilter({locale}:{locale:Locale}) {
 const [active,setActive]=useState<(typeof portfolioFilters)[number]["id"]>("all");
 const [query,setQuery]=useState("");
 const searchId=useId();
 const term=normalize(query);
 const ar=locale==="ar";
 const filtered=caseModels.filter(model=>(active==="all"||model.category===active)&&(!term||normalize([model.title[locale],model.serviceType[locale],model.problem[locale],model.solution[locale],...model.servicesUsed[locale]].join(" ")).includes(term)));
 const reset=()=>{setActive("all");setQuery("");};
 return <div data-portfolio-explorer>
  <div className="brand-card mb-6 overflow-hidden rounded-[1.5rem]">
   <div className="grid gap-5 bg-[#08132D] p-5 text-white sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
    <div><p className="text-xs font-bold tracking-widest text-cyan-200">MAVVIX / SOLUTION FINDER</p>
     <h3 className="mt-2 text-xl font-black leading-relaxed sm:text-2xl">{ar?"ابدأ من احتياجك، مش من اسم التقنية":"Start with your business need, not the technology"}</h3>
     <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-200">{ar?"اختار نوع الحل أو ابحث عن المشكلة اللي بتواجه فريقك. كل تجربة هنا توضح نطاقًا مقترحًا، مش نتيجة مبيعات مضمونة.":"Choose a solution type or search for your team's challenge. Each example illustrates proposed scope, not guaranteed sales results."}</p>
    </div>
    <Link href={localizePath(locale,"/demos/lead-flow")} className="inline-flex min-h-12 items-center justify-between gap-3 rounded-xl border border-white/30 px-4 py-3 text-sm font-bold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200">{ar?"جرّب مسار متابعة العملاء":"Try the lead workflow"}<ArrowUpRight size={18} className="shrink-0" aria-hidden="true"/></Link>
   </div>
   <div className="space-y-5 p-4 sm:p-6">
    <div>
     <label htmlFor={searchId} className="mb-2 block text-sm font-bold">{ar?"ابحث عن حل":"Search solutions"}</label>
     <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[var(--card-border)] bg-[var(--surface-secondary)] px-3 focus-within:ring-2 focus-within:ring-blue-500">
      <Search size={19} className="shrink-0 text-[var(--ui-muted)]" aria-hidden="true"/>
      <input id={searchId} data-portfolio-search type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder={ar?"مثال: واتساب، حجوزات، متجر":"e.g. WhatsApp, bookings, store"} className="min-h-12 min-w-0 flex-1 bg-transparent text-sm outline-none" maxLength={120}/>
      {query&&<button type="button" onClick={()=>setQuery("")} aria-label={ar?"مسح البحث":"Clear search"} className="grid size-11 shrink-0 place-items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"><X size={19} aria-hidden="true"/></button>}
     </div>
    </div>
    <div role="group" aria-label={ar?"تصفية الحلول حسب النوع":"Filter by category"} className="flex flex-wrap gap-2">
     {portfolioFilters.map(f=>{const count=f.id==="all"?caseModels.length:caseModels.filter(m=>m.category===f.id).length;return <button key={f.id} type="button" data-portfolio-filter={f.id} aria-pressed={active===f.id}
      onClick={()=>{setActive(f.id);trackEvent("portfolio_filter",{locale,filter:f.id})}}
      className={"inline-flex min-h-11 items-center gap-2 rounded-full border px-3 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 "+(active===f.id?"border-[#0954D5] bg-[#0954D5] text-white":"border-[var(--card-border)] bg-[var(--card)] text-[var(--foreground)] hover:border-blue-500")}>
      {f.label[locale]}<span className={"rounded-full px-2 py-0.5 text-xs tabular-nums "+(active===f.id?"bg-white/20":"bg-[var(--surface-secondary)]")}>{count}</span>
     </button>})}
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--card-border)] pt-3">
     <p role="status" aria-live="polite" aria-atomic="true" data-portfolio-count={filtered.length} className="brand-body text-sm">{ar?"عرض":"Showing"} <strong className="tabular-nums">{filtered.length}</strong> {ar?"من":"of"} {caseModels.length} {ar?"حلول":"solutions"}</p>
     {(active!=="all"||query)&&<button data-portfolio-reset type="button" onClick={reset} className="min-h-11 rounded-lg px-2 text-sm font-bold text-[var(--ui-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500">{ar?"إعادة ضبط الفلاتر":"Reset filters"}</button>}
    </div>
   </div>
  </div>
  {filtered.length?<div data-portfolio-results className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
   {filtered.map(m=><CaseModelCard key={m.id} model={m} locale={locale}/>)}
  </div>:<div data-portfolio-empty className="brand-card rounded-[1.5rem] p-8 text-center sm:p-12">
   <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-[var(--surface-secondary)] text-[var(--ui-link)]"><Search size={25} aria-hidden="true"/></div>
   <h3 className="mt-4 text-xl font-black">{ar?"مفيش نتائج مطابقة":"No matching solutions"}</h3>
   <p className="brand-body mx-auto mt-2 max-w-md text-sm leading-7">{ar?"جرّب كلمة أبسط أو شيل الفلتر. ولو احتياجك مختلف، نقدر نناقش نطاق مخصص.":"Try a simpler term or clear your filters. If your needs are different, we can discuss a custom scope."}</p>
   <button type="button" onClick={reset} className="brand-button mt-5 min-h-12">{ar?"عرض كل الحلول":"Show all solutions"}</button>
  </div>}
 </div>;
}
