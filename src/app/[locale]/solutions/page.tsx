import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Workflow } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { solutionGuides } from "@/data/solutions";
import { seoEntries } from "@/data/seo";
import { localizePath } from "@/lib/i18n";
import { LocaleParams, resolveLocale } from "@/lib/route";
import { getBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({params}:{params:LocaleParams}):Promise<Metadata>{return buildMetadata(await resolveLocale(params),seoEntries.solutions)}
export default async function SolutionsIndex({params}:{params:LocaleParams}){
 const locale=await resolveLocale(params);const ar=locale==="ar";
 return <>
  <JsonLd id={"solutions-crumb-"+locale} data={getBreadcrumbSchema(locale,[{name:ar?"الرئيسية":"Home",path:"/"},{name:ar?"حلول حسب النشاط":"Solutions by industry",path:"/solutions"}])}/>
  <section className="border-b border-white/10 bg-[#081320]"><div className="mx-auto grid max-w-7xl items-center gap-9 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
    <div><p className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-teal-300"><Workflow size={18}/>{ar?"حلول تشغيلية حسب القطاع":"Operational solutions"}</p><h1 className="mt-5 text-4xl font-black text-white sm:text-5xl">{ar?"افهم احتياج نشاطك قبل ما تشتري نظام":"Map your business workflow before choosing software"}</h1><p className="mt-5 text-base leading-8 text-slate-300">{ar?"مش كل نشاط محتاج نظام جديد. الأدلة دي بتوضح سير العمل المطلوب، والأسئلة اللي لازم تتسأل، وإمتى برنامج جاهز أو تكامل بسيط يكون أحسن من تطوير كامل.":"Not every business needs a custom platform. These guides explain what a working process should cover, the trade-offs to examine, and where ready-made software or integration is the better choice."}</p></div>
    <Image src="/visuals/operations-map.svg" width={1200} height={720} alt={ar?"مخطط توضيحي لمسار العمليات داخل نظام إداري":"Operational workflow illustration"} className="h-auto w-full rounded-2xl border border-white/10" priority/>
  </div></section>
  <section className="section-pad bg-surface-primary"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{solutionGuides.map(item=><Link key={item.slug} href={localizePath(locale,"/solutions/"+item.slug)} className="brand-card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-[var(--ui-link)]"><span className="text-xs font-bold uppercase tracking-widest text-[var(--ui-link)]">{ar?"دليل قطاع":"Industry guide"}</span><h2 className="mt-5 text-xl font-black text-[var(--foreground)]">{item.title[locale]}</h2><p className="mt-3 flex-1 text-sm leading-7 text-[var(--ui-muted)]">{item.description[locale]}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)]">{ar?"اقرأ المتطلبات":"Explore requirements"}<ArrowUpRight size={16}/></span></Link>)}</div></div></section>
 </>;
}