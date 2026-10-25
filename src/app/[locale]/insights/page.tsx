import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { getArticleVisual } from "@/lib/article-visual";
import { insights } from "@/data/insights";
import { seoEntries } from "@/data/seo";
import { localizePath } from "@/lib/i18n";
import { LocaleParams, resolveLocale } from "@/lib/route";
import { getBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({params}:{params:LocaleParams}):Promise<Metadata>{
 const locale=await resolveLocale(params);
 return buildMetadata(locale,seoEntries.insights);
}

export default async function InsightsPage({params}:{params:LocaleParams}){
 const locale=await resolveLocale(params);
 const ar=locale==="ar";
 const sortedInsights=[...insights].sort((a,b)=>b.date.localeCompare(a.date));
 return <>
  <JsonLd id={"insights-breadcrumb-"+locale} data={getBreadcrumbSchema(locale,[{name:ar?"الرئيسية":"Home",path:"/"},{name:ar?"المقالات والأدلة":"Insights & Guides",path:"/insights"}])}/>
  <section className="relative overflow-hidden border-b border-white/10 bg-[#081320]">
   <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
    <div>
     <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-300"><BookOpen size={16}/>{ar?"مكتبة مافكس المعرفية":"Mavvix technical insights"}</span>
     <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">{ar?"أدلة عملية لاختيار الأنظمة وتطويرها":"Useful answers before the next software decision"}</h1>
     <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">{ar?"بتصرف على إعلانات والأوردرات بترجع؟ الحجز بيتلغبط؟ أو بتبيع ومش عارف المخزون راح فين؟ هنا أدلة عملية تشخّص المشكلة وتحدد الحل والخطوة اللي لازم تختبرها قبل ما تدفع.":"Practical perspectives on buying, building and integrating systems. We explain trade-offs, implementation decisions and the questions worth asking before a contract."}</p>
    </div>
    <Image src="/visuals/editorial-library.svg" width={1200} height={720} alt={ar?"رسم توضيحي لمكتبة أدلة تقنية وأنظمة أعمال":"Editorial illustration of software system guides"} className="h-auto w-full rounded-2xl border border-white/10" priority/>
   </div>
  </section>
  <section className="section-pad bg-surface-primary">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
     <div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-2xl font-black text-[var(--foreground)]">{ar?"أحدث الأدلة":"Featured guides"}</h2><p className="mt-2 text-sm text-[var(--ui-muted)]">{ar?"اختيار النظام، عمليات التشغيل، والتكاملات":"Buying decisions, operations and integrations"}</p></div><span className="text-xs text-[var(--ui-muted)]">{insights.length} {ar?"أدلة":"guides"}</span></div>
     <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
       {sortedInsights.map(article=>{const cover=getArticleVisual(article,locale);return <Link key={article.slug} href={localizePath(locale,"/insights/"+article.slug)} className="brand-card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-blue-400">
         <div className="relative h-44 overflow-hidden border-b border-white/10 bg-[#0d1a2a]"><Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className={"bg-[var(--surface-deep)] transition duration-500 group-hover:scale-[1.03] "+(cover.illustrative?"object-contain":"object-cover")}/></div>
         <div className="flex flex-1 flex-col p-6"><span className="text-xs font-semibold text-[var(--ui-link)]">{article.category[locale]}</span><h3 className="mt-3 text-xl font-bold leading-snug text-[var(--foreground)]">{article.title[locale]}</h3><p className="mt-3 flex-1 text-sm leading-7 text-[var(--ui-muted)]">{article.description[locale]}</p><div className="mt-7 flex items-center justify-between border-t border-[var(--card-border)] pt-4 text-xs text-[var(--ui-muted)]"><span className="flex flex-wrap items-center gap-2"><time dateTime={article.date}>{new Intl.DateTimeFormat(ar?"ar-EG":"en-US",{dateStyle:"medium",timeZone:"UTC"}).format(new Date(article.date+"T00:00:00Z"))}</time><span>·</span><Clock3 size={14}/>{article.minutes} {ar?"دقائق قراءة":"min read"}</span><span className="inline-flex items-center gap-1 font-bold text-[var(--ui-link)]">{ar?"اقرأ الدليل":"Read guide"}<ArrowUpRight size={15}/></span></div></div>
       </Link>})}
     </div>
    </div>
  </section>
 </>;
}