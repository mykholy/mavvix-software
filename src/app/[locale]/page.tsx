import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, CheckCircle2, Code2, DatabaseZap, Network, ShieldCheck } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { getDictionary } from "@/data/dictionary";
import { services } from "@/data/services";
import { solutionGuides } from "@/data/solutions";
import { insights } from "@/data/insights";
import { seoEntries } from "@/data/seo";
import { localizePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({params}:{params:LocaleParams}):Promise<Metadata>{
 return buildMetadata(await resolveLocale(params),seoEntries.home);
}

export default async function HomePage({params}:{params:LocaleParams}){
 const locale=await resolveLocale(params);
 const dict=getDictionary(locale);
 const ar=locale==="ar";
 const featured=services.filter(s=>["software-development","ecommerce-stores","whatsapp-automation","business-automation"].includes(s.slug));
 const reasons=[
   {icon:DatabaseZap,title:ar?"نربط الموجود بدل تكراره":"Integrate before replacing",description:ar?"لو أدواتك الحالية بتقوم بالمطلوب، ندرس الربط والتحسين قبل اقتراح نظام جديد.":"If your current tools work, we investigate configuration and integration before recommending a replacement."},
   {icon:Network,title:ar?"نطاق تنفيذي مفهوم":"Scope you can review",description:ar?"كل مشروع له مخرجات واعتماديات ومعايير قبول واضحة، مش قائمة مميزات مفتوحة.":"Deliverables, dependencies and acceptance criteria are agreed before development."},
   {icon:ShieldCheck,title:ar?"البيانات والتسليم جزء من الشغل":"Delivery includes the handover",description:ar?"نخطط للصلاحيات والاختبار والتوثيق والتسليم من البداية.":"Access, testing, documentation and handover are part of the plan."},
 ];
 return <>
  <Hero locale={locale}/>
  <section className="border-b border-teal-300/15 bg-[#0b1b2c] py-9">
   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
     <div>
      <p className="text-xs font-bold uppercase tracking-widest text-teal-300">{ar?"ابدأ بخطوة محددة":"Start with one clear outcome"}</p>
      <h2 className="mt-2 text-xl font-black text-white sm:text-2xl">{ar?"صفحة هبوط من 8,900 ج • تنظيم Leads من 7,900 ج • Laravel Pilot من 5,000 ج":"Landing page from EGP 8,900 • Lead intake from EGP 7,900 • Laravel pilot from EGP 5,000"}</h2>
      <p className="mt-2 text-sm leading-7 text-slate-300">{ar?"أسعار بداية لخدمات محددة بنطاق واضح. السعر النهائي والمدة بعد مراجعة المتطلبات.":"Starting prices for scoped work. Final pricing and timelines follow a requirements review."}</p>
     </div>
     <Link href={localizePath(locale,"/offers")} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-black text-slate-950 hover:bg-teal-200">{ar?"تفاصيل عروض التنفيذ":"View quick-start offers"}<ArrowUpRight size={16}/></Link>
    </div>
   </div>
  </section>
  <section className="section-pad bg-surface-primary">
   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
     <div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-widest text-teal-300">{ar?"ماذا نقدم؟":"What we deliver"}</p><h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">{dict.home.servicesTitle}</h2><p className="mt-4 text-base leading-8 text-slate-300">{ar?"من موقع يستقبل الطلبات، إلى تكامل يربط أدوات شركتك، إلى تطوير خلفي للوكالات. بنحدد المخرجات قبل ما نختار التقنية.":"From customer-facing websites to reliable integrations and backend delivery for agencies. We define the outcome before choosing the technology."}</p></div>
     <Link href={localizePath(locale,"/services")} className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-teal-200 hover:text-white">{ar?"جميع الخدمات":"All services"}<ArrowUpRight size={16}/></Link>
    </div>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featured.map(s=><ServiceCard key={s.slug} service={s} locale={locale}/>)}</div>
   </div>
  </section>
  <section className="section-pad border-y border-white/10 bg-[#0a1421]"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
   <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-widest text-teal-300">{ar?"حسب طريقة تشغيل شركتك":"By operational need"}</p><h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">{ar?"حلول تبدأ من المشكلة الحقيقية":"System choices grounded in the workflow"}</h2><p className="mt-4 text-base leading-8 text-slate-300">{ar?"تصفح احتياجات الأنشطة المختلفة، وخد فكرة عن الأسئلة والخطوات اللي لازم تتحسم قبل شراء أي نظام.":"Explore the workflows, trade-offs and requirements worth clarifying before you buy software."}</p></div><Link href={localizePath(locale,"/solutions")} className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-teal-200 hover:text-white">{ar?"كل القطاعات":"Explore all guides"}<ArrowUpRight size={16}/></Link></div>
   <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{solutionGuides.slice(0,6).map(s=><Link key={s.slug} href={localizePath(locale,"/solutions/"+s.slug)} className="group rounded-xl border border-white/10 bg-white/[0.035] p-6 transition hover:border-teal-300/35"><h3 className="text-lg font-black text-white">{s.title[locale]}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{s.description[locale]}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-200">{ar?"تفاصيل الاحتياج":"Understand the scope"}<ArrowUpRight size={16}/></span></Link>)}</div>
  </div></section>
  <section className="section-pad bg-surface-primary"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-widest text-teal-300">{ar?"طريقتنا":"Our approach"}</p><h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">{ar?"مش كل مشكلة تحتاج برنامج من الصفر":"The right answer isn't always a new product"}</h2></div><div className="mt-9 grid gap-5 lg:grid-cols-3">{reasons.map(x=>{const Icon=x.icon;return <div key={x.title} className="rounded-xl border border-white/10 bg-white/[0.04] p-7"><Icon className="size-7 text-teal-300" aria-hidden="true"/><h3 className="mt-5 text-xl font-bold text-white">{x.title}</h3><p className="mt-3 text-sm leading-8 text-slate-300">{x.description}</p></div>})}</div></div></section>
  <section className="section-pad border-y border-white/10 bg-[#081522]"><div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
    <div><p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-teal-300"><Code2 size={16}/>{ar?"لشركات التصميم والوكالات":"For digital agencies"}</p><h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">{ar?"شريك Laravel وBackend يعمل مع فريقك":"White-label Laravel and backend delivery"}</h2><p className="mt-5 max-w-xl text-base leading-8 text-slate-300">{ar?"لو وكالتك بتحتاج تنفيذ API أو تكاملات أو دعم تقني مستمر بدون تعيين دائم، نبدأ بمشروع Pilot مدفوع ونظام تسليم واضح.":"When your agency needs API delivery, integrations or reserved backend capacity, start with a scoped paid pilot before committing to a longer partnership."}</p><Link href={localizePath(locale,"/partners")} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-slate-950 hover:bg-teal-100">{ar?"تعرف على الشراكة":"Explore partnerships"}<ArrowUpRight size={16}/></Link></div>
    <div className="rounded-2xl border border-white/10 bg-[#13283c] p-7"><p className="text-sm font-bold text-teal-200">{ar?"داخل اتفاق التنفيذ":"In an agreed delivery scope"}</p><div className="mt-6 space-y-5">{(ar?["مراجعة نطاق ومخرجات", "تذاكر وPull Requests قابلة للمراجعة","توثيق واختبار وتسليم","سرية وحدود تواصل مع العميل"]:["Scoped outcomes and review points","Traceable tickets and pull requests","Testing and documented handover","Confidentiality and client boundaries"]).map(x=><div key={x} className="flex items-start gap-3 border-b border-white/10 pb-4 text-sm font-semibold text-slate-200 last:border-0"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-300"/>{x}</div>)}</div></div>
  </div></section>
  <section className="section-pad bg-surface-primary"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-teal-300"><BookOpen size={16}/>{ar?"مكتبة المعرفة":"Knowledge library"}</p><h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">{ar?"قبل ما تدفع في نظام، افهم القرار":"Read before you commission software"}</h2></div><Link href={localizePath(locale,"/insights")} className="inline-flex items-center gap-2 text-sm font-bold text-teal-200 hover:text-white">{ar?"كل المقالات":"All insights"}<ArrowUpRight size={16}/></Link></div>
    <div className="mt-9 grid gap-5 md:grid-cols-3">{insights.slice(0,3).map(a=><Link href={localizePath(locale,"/insights/"+a.slug)} key={a.slug} className="group flex flex-col rounded-xl border border-white/10 bg-white/[0.035] p-6 hover:border-teal-300/35"><span className="text-xs font-bold text-teal-300">{a.category[locale]}</span><h3 className="mt-3 text-lg font-black leading-7 text-white">{a.title[locale]}</h3><p className="mt-3 flex-1 text-sm leading-7 text-slate-400">{a.description[locale]}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-200">{ar?"اقرأ المقال":"Read guide"}<ArrowUpRight size={16}/></span></Link>)}</div>
  </div></section>
  <section className="border-t border-white/10 bg-[#0a1421] py-16"><div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"><div><p className="text-xs font-bold uppercase tracking-widest text-teal-300">{ar?"ابدأ بالمشكلة":"Start with the problem"}</p><h2 className="mt-3 text-3xl font-black text-white">{ar?"احكي لنا إيه اللي بيعطل شغلك":"Tell us what's slowing the team down"}</h2><p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">{ar?"مش لازم تعرف اسم النظام اللي محتاجه. ابعت المشكلة والبرامج اللي بتستخدمها حاليًا.":"You don't need to know which product you need. Share the workflow and tools you already use."}</p></div><Link href={localizePath(locale,"/contact")} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-300 px-6 py-3 text-sm font-black text-slate-950 hover:bg-teal-200">{ar?"ناقش مشروعك":"Discuss your project"}<ArrowUpRight size={16}/></Link></div></section>
 </>;
}
