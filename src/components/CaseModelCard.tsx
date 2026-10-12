import Image from "next/image";
import { getDictionary } from "@/data/dictionary";
import { text } from "@/lib/i18n";
import { CaseModel, Locale } from "@/lib/types";

export function CaseModelCard({ model, locale }: {model:CaseModel;locale:Locale}) {
  const dict = getDictionary(locale);
  const ar=locale==="ar";
  return <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
    <div className="relative aspect-[16/8] border-b border-white/10 bg-[#10253a]">
      <Image src={model.category==="automation"||model.category==="saas"?"/visuals/operations-map.svg":"/visuals/editorial-library.svg"} fill sizes="(max-width: 1024px) 100vw, 50vw" alt={ar?"رسم توضيحي لنموذج عمل تقني":"Concept illustration for a software project brief"} className="object-cover opacity-90"/>
      <span className="absolute bottom-4 start-4 rounded-lg border border-white/15 bg-[#091321]/90 px-3 py-2 text-xs font-semibold text-teal-200">{ar?"مثال توضيحي · ليس مشروع عميل":"Concept brief · Not a client case"}</span>
    </div>
    <div className="p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-teal-300">{text(model.serviceType,locale)}</p>
      <h3 className="mt-3 text-xl font-black leading-snug text-white">{text(model.title,locale)}</h3>
      <CaseLine label={dict.common.problem} value={text(model.problem,locale)}/>
      <CaseLine label={dict.common.solution} value={text(model.solution,locale)}/>
      <div className="mt-6 flex flex-wrap gap-2">{text(model.servicesUsed,locale).map(service=><span key={service} className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-300">{service}</span>)}</div>
    </div>
  </article>;
}
function CaseLine({label,value}:{label:string;value:string}){
 return <p className="mt-4 text-sm leading-7 text-slate-300"><span className="font-bold text-white">{label}: </span>{value}</p>;
}
