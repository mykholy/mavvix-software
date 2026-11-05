import type { Metadata } from "next";
import Image from "next/image";
import { getArticleVisual } from "@/lib/article-visual";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpen, Clock3 } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { ArticleShare } from "@/components/ArticleShare";
import { insights, getInsight } from "@/data/insights";
import { getSolution } from "@/data/solutions";
import { localizePath } from "@/lib/i18n";
import { getBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { locales } from "@/lib/types";
import { resolveLocale } from "@/lib/route";

type Params=Promise<{locale:string;slug:string}>;
export const dynamicParams=false;
export function generateStaticParams(){return locales.flatMap(locale=>insights.map(article=>({locale,slug:article.slug})))}
export async function generateMetadata({params}:{params:Params}):Promise<Metadata>{
 const {slug}=await params;const locale=await resolveLocale(params);const item=getInsight(slug);if(!item)notFound();
 const meta=buildMetadata(locale,{path:"/insights/"+slug,title:item.title,description:item.description});
 const cover=getArticleVisual(item,locale);
 const coverUrl=cover.src.startsWith("https://")?cover.src:absoluteUrl(cover.src);
 return {...meta,openGraph:{...meta.openGraph,type:"article",publishedTime:item.date,modifiedTime:item.date,images:[{url:coverUrl,alt:cover.alt}]}};

}
export default async function InsightArticlePage({params}:{params:Params}){
 const {slug}=await params;const locale=await resolveLocale(params);const article=getInsight(slug);if(!article)notFound();
 const ar=locale==="ar";
 const mismatchedIndustryGuide=new Set([
   "whatsapp-automation-for-small-businesses",
   "landing-page-for-meta-ads-egypt",
   "crm-lead-follow-up-pipeline-small-team",
   "ai-customer-service-agent-knowledge-handoff",
   "company-website-no-leads-landing-page-fix",
 ]);
 const related=mismatchedIndustryGuide.has(article.slug) ? undefined : getSolution(article.relatedSolution);
 const relatedService=article.relatedService ?? ({
 "whatsapp-automation-for-small-businesses":"whatsapp-automation",
 "landing-page-for-meta-ads-egypt":"landing-pages",
 "crm-lead-follow-up-pipeline-small-team":"lead-management",
 "ai-customer-service-agent-knowledge-handoff":"ai-agent",
 "laravel-api-integration-acceptance-checklist":"laravel-api",
 "company-website-no-leads-landing-page-fix":"landing-pages",
 "ecommerce-order-confirmation-reduce-returns":"ecommerce-stores",
 "clinic-appointment-no-show-whatsapp-reminders":"booking-automation",
 "repair-center-ticket-tracking-whatsapp-customer-updates":"business-automation",
 "pos-inventory-small-retail-business-guide":"software-development",
 "clinic-appointments-software-cost-scope":"booking-automation",
 "repair-center-software-checklist":"software-development",
 "ecommerce-integration-errors-webhooks":"ecommerce-stores"
 } as Record<string,string>)[article.slug];
 const cover=getArticleVisual(article,locale);

 const basePath="/insights/"+slug;
 const breadcrumbs=[{name:ar?"الرئيسية":"Home",path:"/"},{name:ar?"الأدلة":"Insights",path:"/insights"},{name:article.title[locale],path:basePath}];
 const schema={"@context":"https://schema.org","@type":"BlogPosting",headline:article.title[locale],description:article.description[locale],datePublished:article.date,dateModified:article.date,inLanguage:ar?"ar-EG":"en",mainEntityOfPage:absoluteUrl("/"+locale+basePath),image:cover.src.startsWith("https://")?cover.src:absoluteUrl(cover.src),author:{"@type":"Organization",name:siteConfig.name,url:siteConfig.url},publisher:{"@type":"Organization",name:siteConfig.name,logo:{"@type":"ImageObject",url:absoluteUrl(siteConfig.logoPath)}}};
 const other=insights.filter(x=>x.slug!==slug).sort((a,b)=>Number(b.relatedSolution===article.relatedSolution)-Number(a.relatedSolution===article.relatedSolution)).slice(0,3);

 return <>
  <JsonLd id={"article-"+slug+"-"+locale} data={schema}/>
  <JsonLd id={"breadcrumbs-"+slug+"-"+locale} data={getBreadcrumbSchema(locale,breadcrumbs)}/>
  <article className="bg-surface-primary">
   <header className="border-b border-white/10 bg-[#081320]">
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap gap-2 text-xs text-slate-400"><Link href={localizePath(locale,"/")} className="hover:text-teal-300">{ar?"الرئيسية":"Home"}</Link><span>/</span><Link href={localizePath(locale,"/insights")} className="hover:text-teal-300">{ar?"الأدلة":"Insights"}</Link></nav>
      <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-teal-300"><span>{article.category[locale]}</span><span className="text-slate-500">•</span><span className="inline-flex items-center gap-1"><Clock3 size={14}/>{article.minutes} {ar?"دقائق":"min"}</span></div>
      <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">{article.title[locale]}</h1>
      <p className="mt-6 text-lg leading-9 text-slate-300">{article.intro[locale]}</p>
      <p className="mt-5 text-xs text-slate-400">{ar?"إعداد: فريق مافكس التقني · نُشر: ":"By Mavvix Software editorial team · Published: "}{article.date}</p>
    </div>
   </header>
   <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
     <Image src={cover.src} width={1200} height={720} alt={cover.alt} sizes="(max-width:1024px) 100vw, 900px" className={"aspect-[5/3] w-full rounded-xl border border-[var(--card-border)] bg-[var(--surface-deep)] "+(cover.illustrative?"object-contain":"object-cover")} priority/>

     <ArticleShare locale={locale} title={article.title[locale]} url={absoluteUrl("/"+locale+basePath)} />

     <div className="mt-12 space-y-12">
       {article.sections.map((section,index)=><section key={index} className="border-b border-[var(--card-border)] pb-10 last:border-b-0">
          <h2 className="mb-5 text-2xl font-black leading-snug text-[var(--foreground)]">{section.heading[locale]}</h2>
          <div className="space-y-5 text-base leading-9 text-[var(--ui-muted)]">{section.body[locale].split(/\n\s*\n/).filter(Boolean).map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div>
          {section.checklist?<ul className="mt-6 space-y-3 rounded-xl border border-teal-300/15 bg-teal-300/[0.05] p-5">{section.checklist[locale].map(line=><li key={line} className="flex items-start gap-3 text-sm leading-7 text-[var(--ui-muted)]"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-300"/>{line}</li>)}</ul>:null}
        </section>)}
     </div>
     <aside className="mt-8 rounded-2xl border border-teal-300/20 bg-teal-300/[0.06] p-6 sm:p-8">
       <h2 className="text-xl font-black text-[var(--foreground)]">{ar?"الخلاصة العملية":"Practical takeaway"}</h2><p className="mt-4 text-base leading-8 text-[var(--ui-muted)]">{article.takeaway[locale]}</p>
     </aside>
     {related?<div className="mt-9 brand-card p-6">
        <p className="text-xs font-semibold text-[var(--ui-link)]">{ar?"دليل الحل المرتبط":"Related solution guide"}</p>
        <h3 className="mt-2 text-lg font-bold text-[var(--foreground)]">{related.title[locale]}</h3>
        <p className="mt-2 text-sm leading-7 text-[var(--ui-muted)]">{related.description[locale]}</p>
        <Link href={localizePath(locale,"/solutions/"+related.slug)} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)] hover:text-[var(--foreground)]">{ar?"استكشف متطلبات الحل":"Explore the solution"}<ArrowUpRight size={16}/></Link>
     </div>:null}
     {relatedService ? <aside className="mt-8 rounded-2xl border border-[var(--card-border)] bg-[var(--surface-accent)] p-6 sm:p-8">
       <p className="text-xs font-bold text-[var(--accent-label)]">{ar?"هل دي المشكلة اللي بتواجه نشاطك؟":"Is this the bottleneck your team faces?"}</p>
       <h2 className="mt-3 text-2xl font-black text-[var(--foreground)]">{ar?"خلّي الحل على مقاس شغلك بدل تجربة أدوات عشوائية":"Get a scoped fix for your actual workflow"}</h2>
       <p className="mt-3 text-sm leading-8 text-[var(--ui-muted)]">{ar?"ابعت نوع النشاط والأدوات اللي بتستخدمها وأهم خطوة بتضيع فيها الطلبات أو الوقت. نراجع هل الأفضل تعديل الموجود، ربط نظامين، أو بناء جزء مخصص.":"Share your business, current tools and the point where time or leads are lost. We will assess whether configuration, integration or focused development is the sensible first step."}</p>
       <Link href={localizePath(locale,"/services/"+relatedService)} className="mt-5 inline-flex text-sm font-bold text-[var(--ui-link)] hover:underline">{ar?"شوف تفاصيل الخدمة":"Explore the relevant service"}</Link>
       <Link href={localizePath(locale,"/contact")+"?service="+encodeURIComponent(relatedService)} className="brand-button mt-5">{ar?"اطلب مراجعة المشكلة":"Discuss a practical fix"}<ArrowUpRight size={16}/></Link>
     </aside> : null}
     {!relatedService ? <div className="mt-10 rounded-xl border border-[var(--card-border)] p-6">
       <h2 className="text-xl font-bold text-[var(--foreground)]">{ar?"عايز تراجع احتياج شركتك قبل شراء نظام؟":"Need to scope a system before purchasing?"}</h2>
       <p className="mt-3 text-sm leading-7 text-[var(--ui-muted)]">{ar?"ابعتلنا وصف المشكلة والأدوات الحالية، ونبدأ بتحديد الخطوة المناسبة دون افتراض إنك محتاج تطوير جديد.":"Tell us about your existing tools and actual bottleneck. We can start by deciding whether configuration, integration or custom development is justified."}</p>
       <Link href={localizePath(locale,"/contact")} className="mt-5 brand-button">{ar?"ناقش احتياجك":"Discuss your requirements"}<ArrowUpRight size={16}/></Link>
     </div> : null}
   </div>
  </article>
  <section className="section-pad border-t border-[var(--card-border)] bg-surface-secondary"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><h2 className="mb-7 inline-flex items-center gap-2 text-2xl font-black text-[var(--foreground)]"><BookOpen size={22}/>{ar?"أدلة تانية ممكن تفيدك":"Read next"}</h2><div className="grid gap-4 md:grid-cols-3">{other.map(item=><Link key={item.slug} href={localizePath(locale,"/insights/"+item.slug)} className="rounded-xl border border-[var(--card-border)] p-5 transition hover:border-teal-300/30"><p className="text-xs text-[var(--ui-link)]">{item.category[locale]}</p><h3 className="mt-3 font-bold leading-7 text-[var(--foreground)]">{item.title[locale]}</h3><span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ui-muted)]">{ar?"اقرأ الدليل":"Read guide"}<ArrowUpRight size={14}/></span></Link>)}</div></div></section>
 </>;
}