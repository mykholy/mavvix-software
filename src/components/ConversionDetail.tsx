import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ArrowUpRight, CheckCircle2, CircleHelp, FileCheck2, MessageSquareMore, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/types";
import { localizePath } from "@/lib/i18n";
import { JsonLd } from "@/components/JsonLd";
import type { ConversionBrief } from "@/data/conversion-briefs";

type Props = {locale:Locale;slug:string;kind:"service"|"solution";brief:ConversionBrief;fallbackSrc?:string};
export function ConversionDetail({locale,slug,kind,brief,fallbackSrc}:Props){
 const ar=locale==="ar";
 // The ZIP's optimized WebP files must be copied under public/images/mavvix.
 // Until deployment contains the file, render an existing asset rather than a 404.
 const localFile=brief.image.startsWith("/images/mavvix/")&&existsSync(join(process.cwd(),"public",brief.image.slice(1)));
 const imageSrc=localFile?brief.image:(fallbackSrc||"/visuals/operations-map.svg");
 const contact=localizePath(locale,"/contact")+"?service="+encodeURIComponent(slug);

 const commonFaq=[
   {q:ar?"هل الحل قابل للتخصيص حسب نشاطي؟":"Can the solution be tailored to my workflow?",a:ar?"نراجع طريقة التشغيل الحالية ونحدد المكونات والتكاملات المطلوبة قبل اعتماد نطاق التنفيذ.":"We review your current workflow and agree on the required features and integrations before implementation."},
   {q:ar?"هل السعر والمدة ثابتين؟":"Are price and timeline fixed?",a:ar?"بنراجع النطاق والتكاملات والبيانات المطلوبة الأول، وبعدها نقدم عرضًا بمخرجات ومراحل واضحة.":"Scope, integrations and data requirements are reviewed before a deliverable-based estimate."},
   {q:ar?"إيه اللي بيكون ضمن التسليم للمشروع ده؟":"What exactly is included in the project handover?",a:brief.deliver[locale].map(x=>x.replace(/[.؛;\s]+$/u,"")).join(ar?"، ":"; ")},
 ];
 const schema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:commonFaq.map(x=>({"@type":"Question",name:x.q,acceptedAnswer:{"@type":"Answer",text:x.a}}))};
 return <>
 <JsonLd id={"conversion-faq-"+kind+"-"+slug+"-"+locale} data={schema}/>
 <section className="section-pad bg-surface-primary" aria-labelledby={"inside-"+kind+"-"+slug}>
   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
     <div className="max-w-3xl"><p className="brand-eyebrow">{brief.eyebrow[locale]}</p>
       <h2 id={"inside-"+kind+"-"+slug} className="brand-heading mt-4">{brief.hook[locale]}</h2>
       <p className="brand-body mt-4 text-base">{slug==="ai-agent"
            ? (ar?"المساعد يجاوب من معلومات نشاطك المعتمدة، ويتوقف لما السعر أو المعلومة مش موجودة، ويحوّل الحالات الحساسة لموظف.":"Use approved knowledge for answers, decline unsupported claims, and escalate sensitive requests to people.")
            : slug==="whatsapp-automation"
            ? (ar?"من رسالة واتساب للاستفسار المنظم: نجمع البيانات الأساسية بالموافقة، ونحدّد المسؤول والخطوة التالية وتوقيت المتابعة.":"Turn WhatsApp messages into structured, consent-based inquiries with clear ownership and follow-up.")
            : slug==="lead-management"
            ? (ar?"بدل سؤال مين رد على العميل؟ تتابع كل فرصة بمصدر واضح وحالة ومسؤول وتاريخ تواصل وخطوة تالية.":"Track each lead by source, stage, owner, last contact, and next action instead of losing it in chat.")
            : (ar?"بنحوّل المشكلة لمسار واضح: إيه اللي بيضيع دلوقتي، وإزاي فريقك هيمسك كل حالة من غير ما يفضل يدور في الشات والجداول.":"Turn the bottleneck into a clear operating flow, with ownership and measurable handover rather than another disconnected tool.")}</p>
     </div>
     <div className="mt-9 grid gap-8 lg:grid-cols-[1.13fr_.87fr] lg:items-start">
       <figure className="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--surface-secondary)]">
         <div className="relative aspect-[16/10] overflow-hidden"><Image src={imageSrc} alt={brief.alt[locale]} fill sizes="(max-width:1023px) 100vw, 58vw" className="object-contain" quality={84}/></div>

       </figure>
       <div className="space-y-3">
         <h3 className="text-xl font-black text-[var(--foreground)]">{ar?"إشارات إن عندك المشكلة دي":"Signs you need this workflow"}</h3>
         {brief.pain[locale].map(p=><div key={p} className="brand-card flex items-start gap-3 p-4 text-sm leading-7 text-[var(--ui-muted)]"><CircleHelp size={19} className="mt-1 shrink-0 text-[var(--ui-link)]"/><p>{p}</p></div>)}
         <Link href={contact} className="brand-button mt-4">{brief.cta[locale]}<ArrowUpRight size={17}/></Link>
        {slug==="ai-agent" ? <Link href={localizePath(locale,"/demos/ai-agent")} className="brand-button-outline mt-3">
          {ar?"جرّب سيناريو مساعد AI (محاكاة)":"Try the transparent AI assistant demo"}<ArrowUpRight size={16}/>
        </Link> : null}
         {(slug==="lead-management"||slug==="training-centers-management")?<Link href={localizePath(locale,"/demos/lead-flow")} className="brand-button-outline mt-3">{ar?"جرّب مسار استفسار تفاعلي":"Try the interactive inquiry flow"}<ArrowUpRight size={16}/></Link>:null}
       </div>
     </div>
   </div>
 </section>
 <section className="section-pad bg-surface-secondary">
   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
     <p className="brand-eyebrow">{ar?"رحلة الاستخدام":"The actual journey"}</p>
     <h2 className="brand-heading mt-4">{ar?"من أول طلب لحد الإجراء اللي بعده":"What happens from first inquiry to handoff"}</h2>
     <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{brief.journey[locale].map((p,i)=><article key={p} className="brand-card p-5"><span className="inline-flex size-10 items-center justify-center rounded-xl bg-[var(--surface-deep)] font-bold text-[var(--ui-link)]">{String(i+1).padStart(2,"0")}</span><p className="mt-4 text-sm leading-8 text-[var(--foreground)]">{p}</p></article>)}</div>
   </div>
 </section>
 <section className="section-pad bg-surface-primary">
   <div className="mx-auto grid max-w-7xl gap-9 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
    <div>
      <div className="flex items-center gap-2"><FileCheck2 size={24} className="text-[var(--ui-link)]"/><h2 className="text-2xl font-black text-[var(--foreground)]">{ar?"هتستلم إيه تحديدًا؟":"Exactly what gets handed over"}</h2></div>
      <ul className="mt-6 space-y-3">{brief.deliver[locale].map(x=><li key={x} className="brand-card flex items-start gap-3 p-4 text-sm leading-7 text-[var(--ui-muted)]"><CheckCircle2 size={19} className="mt-1 shrink-0 text-[var(--ui-link)]"/>{x}</li>)}</ul>
    </div>
    <div>
      <div className="flex items-center gap-2"><ShieldCheck size={24} className="text-[var(--ui-link)]"/><h2 className="text-2xl font-black text-[var(--foreground)]">{ar?"الحدود والتكاليف اللي لازم تعرفها":"Scope boundaries worth knowing"}</h2></div>
      <div className="mt-6 space-y-3">{brief.limits[locale].map(x=><p key={x} className="brand-card p-5 text-sm leading-8 text-[var(--ui-muted)]">{x}</p>)}</div>
      <p className="brand-body mt-6 text-sm">{ar?"نتفق على معايير قبول واضحة لكل مرحلة، ونوثق نتائج الاختبارات والتسليم قبل الإطلاق.":"We agree on acceptance criteria for each milestone and document testing and handover before launch."}</p>
    </div>
   </div>
 </section>
 <section className="section-pad bg-surface-secondary">
   <div className="mx-auto max-w-4xl px-4 sm:px-6">
     <div className="flex items-center gap-3"><MessageSquareMore className="text-[var(--ui-link)]"/><h2 className="text-2xl font-black">{ar?"أسئلة قبل طلب عرض السعر":"Frequently asked before scoping"}</h2></div>
     <div className="mt-6 space-y-3">{commonFaq.map(x=><details key={x.q} className="brand-card group p-5"><summary className="cursor-pointer font-bold text-[var(--foreground)]">{x.q}</summary><p className="brand-body mt-4 text-sm">{x.a}</p></details>)}</div>
     <div className="brand-dark mt-9 flex flex-col gap-5 rounded-2xl p-7 sm:flex-row sm:items-center sm:justify-between">
      <div><h3 className="text-xl font-black text-white">{ar?"أرسل 3 تفاصيل ونقترح نقطة البداية":"Share three details to get a sensible first step"}</h3><p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">{ar?"نوع النشاط، الأدوات الحالية، وأهم مشكلة في المتابعة أو التشغيل.":"Your industry, current tools and biggest workflow bottleneck."}</p></div>
      <Link href={contact} className="brand-button shrink-0">{brief.cta[locale]}<ArrowUpRight size={16}/></Link>
     </div>
   </div>
 </section>
 </>;
}
