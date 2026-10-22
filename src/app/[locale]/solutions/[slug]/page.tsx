import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, CircleHelp, ClipboardCheck } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { solutionGuides, getSolution } from "@/data/solutions";
import { solutionVisuals } from "@/data/solution-visuals";
import { solutionConversionBriefs } from "@/data/conversion-briefs";
import { ConversionDetail } from "@/components/ConversionDetail";
import { insights } from "@/data/insights";
import { localizePath } from "@/lib/i18n";
import { getBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { locales } from "@/lib/types";
import { resolveLocale } from "@/lib/route";
type Params=Promise<{locale:string;slug:string}>;
export const dynamicParams=false;
export function generateStaticParams(){return locales.flatMap(locale=>solutionGuides.map(item=>({locale,slug:item.slug})))}
export async function generateMetadata({params}:{params:Params}):Promise<Metadata>{
 const {slug}=await params;const locale=await resolveLocale(params);const item=getSolution(slug);if(!item)notFound();
 return buildMetadata(locale,{path:"/solutions/"+slug,title:item.title,description:item.description});
}
export default async function SolutionPage({params}:{params:Params}){
 const {slug}=await params;const locale=await resolveLocale(params);const item=getSolution(slug);if(!item)notFound();const ar=locale==="ar";const visual=solutionVisuals[slug];
 const breadcrumbs=[{name:ar?"الرئيسية":"Home",path:"/"},{name:ar?"الحلول":"Solutions",path:"/solutions"},{name:item.title[locale],path:"/solutions/"+slug}];
 const schema={"@context":"https://schema.org","@type":"Service",name:item.title[locale],description:item.description[locale],serviceType:item.title[locale],url:absoluteUrl("/"+locale+"/solutions/"+slug),provider:{"@type":"Organization",name:siteConfig.name,url:siteConfig.url},areaServed:{"@type":"Country",name:"Egypt"}};
 const articles=insights.filter(x=>x.relatedSolution===slug);
 return <>
  <JsonLd id={"solution-schema-"+slug+"-"+locale} data={schema}/><JsonLd id={"solution-crumb-"+slug+"-"+locale} data={getBreadcrumbSchema(locale,breadcrumbs)}/>
  <section className="border-b border-white/10 bg-[#081320]"><div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
    <div><nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-xs text-slate-400"><Link href={localizePath(locale,"/")} className="hover:text-white">{ar?"الرئيسية":"Home"}</Link><span>/</span><Link href={localizePath(locale,"/solutions")} className="hover:text-white">{ar?"الحلول":"Solutions"}</Link></nav>
     <p className="mt-8 text-xs font-bold uppercase tracking-widest text-teal-300">{item.title[locale]}</p>
     <h1 className="mt-4 text-3xl font-black leading-tight text-white sm:text-5xl">{item.headline[locale]}</h1><p className="mt-6 text-base leading-8 text-slate-300">{item.intro[locale]}</p>
     <Link href={localizePath(locale,"/contact")} className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-black text-slate-950 hover:bg-teal-200">{ar?"ناقش متطلبات شركتك":"Discuss your requirements"}<ArrowUpRight size={16}/></Link>
    </div><div className="min-w-0">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 bg-[#123554] shadow-2xl">
        {visual
          ? <Image src={visual.src} alt={visual.alt[locale]} fill priority sizes="(max-width:1023px) 100vw, 50vw" className="object-cover" quality={80}/>
          : <Image src="/visuals/operations-map.svg" alt={ar?"مخطط توضيحي لتدفق عمليات النظام":"Illustrative business workflow architecture"} fill priority sizes="(max-width:1023px) 100vw, 50vw" className="object-cover"/>}
        <span className="absolute bottom-4 start-4 rounded-lg border border-white/20 bg-[#091d32]/90 px-3 py-2 text-xs font-bold text-white backdrop-blur">
          {ar?"صورة نشاط توضيحية وليست مشروع عميل":"Industry illustration, not a client project"}
        </span>
      </div>
      {visual ? <p className="mt-3 text-xs leading-6 text-slate-300">
        {ar?"صورة مرخّصة من ":"Licensed photo by "}
        <a href={visual.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-cyan-300 hover:underline">{visual.credit} · Unsplash</a>
      </p> : null}
    </div>
  </div></section>
  <section className="section-pad bg-surface-primary"><div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8"><div><h2 className="text-3xl font-black text-[var(--foreground)]">{ar?"فين بتظهر المشكلة؟":"Where the operational gap appears"}</h2><p className="mt-5 text-base leading-9 text-[var(--ui-muted)]">{item.problem[locale]}</p></div><div className="brand-card p-6 sm:p-8"><h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-[var(--foreground)]"><ClipboardCheck size={22} className="text-[var(--ui-link)]"/>{ar?"نطاق الحل اللي يستحق التقييم":"What a useful scope should include"}</h2><ul className="space-y-4">{item.scope[locale].map(x=><li key={x} className="flex items-start gap-3 text-sm leading-7 text-[var(--ui-muted)]"><CheckCircle2 size={18} className="mt-1 shrink-0 text-[var(--ui-link)]"/>{x}</li>)}</ul></div></div></section>
  <section className="section-pad border-y border-white/10 bg-surface-secondary"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><h2 className="mb-7 flex items-center gap-2 text-3xl font-black text-[var(--foreground)]"><CircleHelp size={26} className="text-[var(--ui-link)]"/>{ar?"أسئلة لازم نحسمها قبل التسعير":"Decisions before asking for a quote"}</h2><div className="grid gap-4 sm:grid-cols-2">{item.decisions[locale].map((x,i)=><div key={x} className="brand-card p-5"><span className="font-mono text-sm font-bold text-[var(--ui-link)]">0{i+1}</span><p className="mt-3 text-sm leading-7 text-[var(--ui-muted)]">{x}</p></div>)}</div></div></section>
  <section className="section-pad bg-surface-primary"><div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><div className="brand-card p-7"><h2 className="text-xl font-black text-[var(--foreground)]">{ar?"بداية تنفيذ واقعية":"A sensible first rollout"}</h2><p className="mt-4 text-sm leading-8 text-[var(--ui-muted)]">{item.rollout[locale]}</p></div><div className="brand-card p-7"><h2 className="text-xl font-black text-[var(--foreground)]">{ar?"ملاحظة قبل الاستثمار":"Before investing"}</h2><p className="mt-4 text-sm leading-8 text-[var(--ui-muted)]">{item.caution[locale]}</p></div></div></section>
  {articles.length?<section className="section-pad bg-surface-secondary"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><h2 className="mb-6 text-2xl font-black text-[var(--foreground)]">{ar?"مقالات مرتبطة":"Related reading"}</h2><div className="grid gap-4 md:grid-cols-2">{articles.map(x=><Link key={x.slug} href={localizePath(locale,"/insights/"+x.slug)} className="brand-card p-6 transition hover:border-blue-400"><h3 className="font-bold text-[var(--foreground)]">{x.title[locale]}</h3><p className="mt-3 text-sm leading-7 text-[var(--ui-muted)]">{x.description[locale]}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)]">{ar?"اقرأ الدليل":"Read guide"}<ArrowUpRight size={15}/></span></Link>)}</div></div></section>:null}
  {solutionConversionBriefs[slug] ? <ConversionDetail kind="solution" locale={locale} slug={slug} brief={solutionConversionBriefs[slug]} fallbackSrc={visual?.src} /> : null}
  <section className="border-t border-white/10 bg-surface-primary py-12"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"><div><h2 className="text-2xl font-black text-[var(--foreground)]">{ar?"نبدأ بتقييم الموجود قبل ما نبني جديد":"Assess existing software before building more"}</h2><p className="mt-3 text-sm leading-7 text-[var(--ui-muted)]">{ar?"ابعت وصف العملية الحالية وأهم مشكلة بتمر بيها.":"Send us your current process and the main bottleneck."}</p></div><Link href={localizePath(locale,"/contact")} className="brand-button shrink-0">{ar?"اطلب مناقشة":"Start a conversation"}<ArrowUpRight size={16}/></Link></div></section>
 </>;
}