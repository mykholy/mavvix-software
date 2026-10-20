"use client";

import { useState } from "react";
import Link from "next/link";
import { localizePath } from "@/lib/i18n";
import { caseModels, portfolioFilters } from "@/data/portfolio";
import { Locale } from "@/lib/types";
import { trackEvent } from "@/lib/tracking";
import { CaseModelCard } from "@/components/CaseModelCard";

export function PortfolioFilter({locale}:{locale:Locale}) {
 const [active,setActive]=useState<(typeof portfolioFilters)[number]["id"]>("all");
 const filtered=active==="all"?caseModels:caseModels.filter(x=>x.category===active);
 const ar=locale==="ar";
 return <div>
  <div className="brand-card mb-9 border-s-4 border-s-blue-600 p-5 sm:p-7">
   <h2 className="text-lg font-black">{ar?"نماذج لأفكار يمكن تنفيذها حسب احتياجك":"Explore real-world industry scenarios"}</h2>
   <p className="brand-body mt-2 text-sm">
    {ar?"الصور فوتوغرافية حقيقية من Unsplash، لكن النماذج دي أفكار تطبيقية لمجالات مختلفة، مش مشاريع منشورة باسم عملاء Mavvix. أي مشروع منفذ بالفعل هنعرضه برابطه وشاشاته بعد موافقة صاحبه.":"Photography is authentic licensed imagery from Unsplash, but these are hypothetical industry solutions, not client projects. Verified delivered work will be listed separately with permission and live evidence."}
   </p>
   <Link href={localizePath(locale,"/demos/lead-flow")} className="brand-button mt-4">
    {ar?"جرّب ديمو متابعة الاستفسارات":"Try the interactive lead-flow demo"}
   </Link>
  </div>
  <div role="group" aria-label={ar?"تصفية النماذج حسب النوع":"Filter by category"} className="-mx-1 mb-7 flex gap-2 overflow-x-auto px-1 pb-3">
   {portfolioFilters.map(f=><button key={f.id} type="button" aria-pressed={active===f.id}
     onClick={()=>{setActive(f.id);trackEvent("portfolio_filter",{locale,filter:f.id})}}
     className={"shrink-0 rounded-full border px-5 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 "+(active===f.id?"border-blue-600 bg-blue-600 text-white":"border-[var(--card-border)] bg-[var(--card)] text-[var(--foreground)] hover:border-blue-500")}>
     {f.label[locale]}
   </button>)}
  </div>
  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
   {filtered.map(m=><CaseModelCard key={m.id} model={m} locale={locale}/>)}
  </div>
 </div>;
}
