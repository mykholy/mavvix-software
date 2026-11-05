import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { portfolioVisuals, portfolioTeaserIds } from "@/data/portfolio-visuals";
import { caseModels } from "@/data/portfolio";
import { ArrowUpRight, CheckCircle2, GraduationCap, HeartPulse, Scissors, Wrench, ShoppingBag, Code2, Compass, Layers3, Rocket, ShieldCheck } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ProductionShowcase } from "@/components/ProductionShowcase";
import { ServiceCard } from "@/components/ServiceCard";
import { IconBadge } from "@/components/IconBadge";
import { services } from "@/data/services";
import { solutionGuides } from "@/data/solutions";
import { insights } from "@/data/insights";
import { quickOffers } from "@/data/quick-offers";
import { seoEntries } from "@/data/seo";
import { localizePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({params}:{params:LocaleParams}):Promise<Metadata>{
 return buildMetadata(await resolveLocale(params),seoEntries.home);
}

export default async function HomePage({params}:{params:LocaleParams}) {
 const locale=await resolveLocale(params);
 const ar=locale==="ar";
 const featured=services.filter(s=>["software-development","ecommerce-stores","whatsapp-automation","business-websites","landing-pages","ai-agent","lead-management","booking-automation","laravel-api"].includes(s.slug));
 const visible=featured.length>=6?featured:services.filter(s=>["software-development","ecommerce-stores","whatsapp-automation","landing-pages","business-websites","lead-management","ai-agent"].includes(s.slug));
 const sectors=[GraduationCap,HeartPulse,Scissors,Wrench,ShoppingBag,Code2];
 const steps=[
   {icon:Compass,title:ar?"نفهم":"Discover",body:ar?"نسمع هدفك وطريقة شغلك الحالية.":"Understand goals and current workflows."},
   {icon:Layers3,title:ar?"نحدد النطاق":"Scope",body:ar?"مخرجات واضحة، اعتماديات وسعر متفق عليه.":"Agree on deliverables, dependencies and price."},
   {icon:Code2,title:ar?"ننفذ":"Build",body:ar?"تنفيذ على مراحل يمكن متابعتها ومراجعتها.":"Deliver in reviewable milestones."},
   {icon:Rocket,title:ar?"نطلق":"Launch",body:ar?"نختبر أهم المسارات قبل التسليم.":"Test key journeys before handover."},
   {icon:ShieldCheck,title:ar?"نسلّم":"Handover",body:ar?"توثيق ودعم ضمن الحدود المتفق عليها.":"Document and support within the agreed scope."},
 ];
 const homepageOffers=quickOffers.filter(o=>["landing-starter","landing-business","landing-pro","backend-pilot"].includes(o.id));
 return <>
  <Hero locale={locale}/>
  <section className="brand-surface border-b border-[var(--card-border)]">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm sm:px-6 lg:px-8">
      <p className="font-semibold">{ar?"بتدير شركة في السعودية أو الإمارات؟ نقدر نناقش تنفيذ نظام أو أتمتة عن بُعد.":"Running a business in Saudi Arabia or the UAE? Explore remote software delivery."}</p>
      <Link className="font-bold text-[var(--ui-link)] hover:underline" href={localizePath(locale,"/markets")}>{ar?"شوف حلول الخليج":"Explore Gulf business services"}</Link>
    </div>
  </section>
  <section className="brand-surface border-b border-[var(--card-border)] py-6">
   <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-6 lg:px-8">
    {(ar?[["نطاق محدد","نعرف هنسلّم إيه"],["خطوات عملية","من الاحتياج إلى التنفيذ"],["تكاملات مناسبة","نستخدم الموجود بذكاء"],["تسليم واضح","ومعايير قبول متفق عليها"]]:[["Clear scope","Know what will be delivered"],["Practical approach","From need to execution"],["Smart integrations","Build on what already works"],["Accountable handover","Agreed acceptance criteria"]]).map(([title,desc],i)=><div key={title} className="flex items-center gap-3 sm:justify-center"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-accent)] text-sm font-black text-[var(--accent-label)]">0{i+1}</span><div><p className="text-sm font-black text-[var(--foreground)]">{title}</p><p className="mt-1 text-xs text-[var(--ui-muted)]">{desc}</p></div></div>)}
   </div>
  </section>
  <ProductionShowcase locale={locale}/>
  <section className="section-pad brand-surface" id="services">
   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl"><p className="brand-eyebrow">{ar?"الخدمات":"Our services"}</p><h2 className="brand-heading mt-4">{ar?<>كل اللي تحتاجه <span className="text-[var(--ui-link)]">لتبني وتطوّر</span> مشروعك.</>:<>Everything you need to <span className="text-[var(--ui-link)]">build and grow.</span></>}</h2><p className="brand-body mt-4">{ar?"من صفحة تستقبل العملاء إلى نظام يربط العمليات: نختار حلولًا تتناسب مع احتياجك، وليس أكبر نظام ممكن.":"From customer-facing pages to connected operations: the right solution for your business, not unnecessary complexity."}</p></div>
      <Link href={localizePath(locale,"/services")} className="inline-flex shrink-0 items-center gap-2 text-sm font-black text-[var(--ui-link)] hover:underline">{ar?"استعرض جميع الخدمات":"Explore all services"}<ArrowUpRight size={17}/></Link>
    </div>
    <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <Link href={localizePath(locale,"/offers")} className="brand-card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-xl">
        <IconBadge name="chart"/>
        <h3 className="mt-6 text-xl font-black">{ar?"صفحات الهبوط":"Landing pages"}</h3>
        <p className="brand-body mt-3 flex-1 text-sm">{ar?"صفحة مركّزة على عرض واحد، بتسهّل التواصل وتجهّز حملة الإعلان للقياس.":"One focused offer, a simple lead journey and practical campaign measurement."}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-[var(--ui-link)]">{ar?"تبدأ من 3,900 جنيه":"From EGP 3,900"}<ArrowUpRight size={16}/></span>
      </Link>
      {visible.slice(0,7).map(service=><ServiceCard key={service.slug} service={service} locale={locale}/>)}
    </div>
   </div>
  </section>
  <section className="brand-dark relative overflow-hidden py-20 lg:py-24">
   <div aria-hidden="true" className="pointer-events-none absolute -end-36 -top-36 size-96 rounded-full bg-blue-600/15 blur-3xl"/>
   <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
     <div className="max-w-2xl"><p className="brand-eyebrow">{ar?"القطاعات اللي بنخدمها":"Industries we serve"}</p><h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl">{ar?<>حلول تناسب <span className="brand-gradient-text">طريقة تشغيل نشاطك.</span></>:<>Solutions built for <span className="brand-gradient-text">real industries.</span></>}</h2><p className="mt-4 max-w-xl text-base leading-8 text-slate-300">{ar?"نراجع رحلة العميل والموظف والبيانات داخل كل نشاط قبل اقتراح التقنية المناسبة.":"We map real operational needs before recommending platforms, integrations or automation."}</p></div>
     <Link href={localizePath(locale,"/solutions")} className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-cyan-300 hover:text-white">{ar?"شوف القطاعات":"Explore industry guides"}<ArrowUpRight size={17}/></Link>
    </div>
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
     {solutionGuides.slice(0,6).map((item,i)=>{const Icon=sectors[i]??Layers3;return <Link key={item.slug} href={localizePath(locale,"/solutions/"+item.slug)} className="group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#153c64] to-[#0a1b30] p-6 transition hover:border-cyan-300/70 hover:from-[#194e7d]"><div aria-hidden="true" className="absolute -end-10 -bottom-10 size-44 rounded-full border-[20px] border-white/5"/><Icon size={30} strokeWidth={1.5} className="relative text-cyan-300"/><div className="relative mt-10 flex items-end justify-between gap-3"><h3 className="text-lg font-black text-white">{item.title[locale]}</h3><ArrowUpRight size={18} className="shrink-0 text-cyan-300 transition group-hover:-translate-y-1"/></div></Link>})}
    </div>
   </div>
  </section>
  <section className="section-pad brand-soft" id="offers">
   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex flex-wrap items-end justify-between gap-5"><div className="max-w-2xl"><p className="brand-eyebrow">{ar?"باقات البداية":"Quick-start packages"}</p><h2 className="brand-heading mt-4">{ar?<>ابدأ أسرع <span className="text-[var(--ui-link)]">بباقة واضحة.</span></>:<>Launch faster with <span className="text-[var(--ui-link)]">a clear scope.</span></>}</h2><p className="brand-body mt-4">{ar?"أسعار بداية لخدمات محددة، والنطاق والتكلفة النهائية بيتأكدوا قبل التعاقد.":"Transparent starting prices, agreed inclusions and exclusions before any project begins."}</p></div><Link href={localizePath(locale,"/offers")} className="inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)]">{ar?"تفاصيل الباقات":"Compare quick-start offers"}<ArrowUpRight size={16}/></Link></div>
    <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
     {homepageOffers.map(offer=><article key={offer.id} className={"brand-card flex flex-col p-6 "+(offer.id==="landing-business"?"ring-2 ring-blue-600":"")}>
      <span className="self-start rounded-lg bg-[var(--surface-accent)] px-3 py-1 text-[10px] font-black text-[var(--accent-label)]">{ar?(offer.id==="landing-business"?"مناسب للحملات":"سعر يبدأ من"):(offer.id==="landing-business"?"For campaigns":"Starting price")}</span>
      <h3 className="mt-5 text-xl font-black">{offer.title[locale]}</h3>
      <p className="mt-3 text-3xl font-black tracking-tight">{offer.price} <span className="text-sm font-bold text-[var(--ui-muted)]">{ar?"جنيه":"EGP"}</span></p>
      <p className="brand-body mt-3 min-h-20 text-sm">{offer.ideal[locale]}</p>
      <ul className="mt-5 flex-1 space-y-3">{offer.deliverables[locale].slice(0,3).map(item=><li className="flex gap-2 text-xs leading-6 text-[var(--ui-muted)]" key={item}><CheckCircle2 size={15} className="mt-1 shrink-0 text-[var(--ui-link)]"/>{item}</li>)}</ul>
      <Link href={localizePath(locale,"/offers#"+offer.id)} className={"mt-7 "+(offer.id==="landing-business"?"brand-button":"brand-button-outline")}>{ar?"شوف التفاصيل":"View details"}<ArrowUpRight size={16}/></Link>
     </article>)}
    </div>
   </div>
  </section>
  <section className="section-pad brand-surface">
   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="mb-10"><p className="brand-eyebrow">{ar?"كيف نعمل؟":"How we work"}</p><h2 className="brand-heading mt-4">{ar?<>خطوات واضحة <span className="text-[var(--ui-link)]">من الفكرة للتسليم.</span></>:<>A clear path from <span className="text-[var(--ui-link)]">idea to impact.</span></>}</h2></div>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{steps.map((step,i)=>{const Icon=step.icon;return <div key={step.title} className="relative rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6"><span className="absolute end-5 top-5 text-3xl font-black text-[var(--accent-label)]/25">0{i+1}</span><Icon size={25} className="relative text-[var(--ui-link)]" strokeWidth={1.7}/><h3 className="mt-6 text-base font-black">{step.title}</h3><p className="brand-body mt-3 text-sm">{step.body}</p></div>})}</div>
   </div>
  </section>
  <section className="section-pad brand-surface">
   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
     <div className="flex flex-wrap items-end justify-between gap-6">
       <div className="max-w-2xl">
         <p className="brand-eyebrow">{ar?"حلول حسب نشاطك":"Solutions by industry"}</p>
         <h2 className="brand-heading mt-4">{ar?"حلول عملية للمبيعات والحجوزات وإدارة التشغيل.":"Practical solutions for sales, bookings and operations."}</h2>
         <p className="brand-body mt-4">{ar?"من تنظيم المنتجات ومتابعة العملاء إلى إدارة المواعيد والتقارير؛ استكشف كيف ممكن نخلي العمليات أوضح وأسرع لفريقك.":"From order management and appointment booking to customer follow-up, explore how better workflows can make daily operations easier."}</p>
       </div>
       <div className="flex flex-wrap items-center gap-4">
       <Link href={localizePath(locale,"/demos/lead-flow")} className="brand-button">{ar?"استكشف رحلة متابعة العملاء":"Explore the lead workflow"}<ArrowUpRight size={16}/></Link>
       <Link href={localizePath(locale,"/portfolio")} className="inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)] hover:underline">{ar?"شاهد كل الأمثلة":"Explore examples"}<ArrowUpRight size={16}/></Link>
       </div>
     </div>
     <div className="mt-9 grid gap-5 md:grid-cols-3">
       {portfolioTeaserIds.map(id=>{
         const visual=portfolioVisuals[id];
         const entry=caseModels.find(item=>item.id===id);
         if(!visual||!entry)return null;
         return <Link key={id} href={localizePath(locale,"/portfolio#"+id)} className="brand-card group overflow-hidden">
           <div className="relative aspect-[16/10] overflow-hidden">
             <Image src={visual.src} alt={visual.alt[locale]} fill sizes="(max-width: 767px) 100vw, 33vw" quality={80} className={(visual.fit==="contain"?"object-contain p-1 sm:p-2":"object-cover")+" transition-transform duration-500 group-hover:scale-[1.04]"}/>
             <span className="absolute bottom-4 start-4 rounded-lg bg-[#091d32]/85 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">{entry.serviceType[locale]}</span>
           </div>
           <div className="p-6"><h3 className="text-lg font-black">{entry.title[locale]}</h3><p className="brand-body mt-2 line-clamp-2 text-sm">{entry.problem[locale]}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)]">{ar?"استعرض الحل":"Explore solution"}<ArrowUpRight size={16}/></span></div>
         </Link>;
       })}
     </div>
   </div>
  </section>
  <section className="brand-soft border-y border-[var(--card-border)] py-16">
   <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.15fr_.85fr] lg:px-8">
    <div><p className="brand-eyebrow">{ar?"للوكالات وشركات البرمجيات":"For agencies & product teams"}</p><h2 className="brand-heading mt-4">{ar?"شريك Laravel وAPI يكمل مع فريقك.":"White-label Laravel and API expertise."}</h2><p className="brand-body mt-5 max-w-2xl">{ar?"لو عندك تكامل متأخر أو Backend محتاج تنفيذ مضبوط، نبدأ بمهمة Pilot مدفوعة بنطاق واختبارات وتسليم قابل للمراجعة.":"Get help with a scoped Laravel ticket, API integration or backend milestone through a reviewable paid pilot."}</p><Link className="brand-button mt-7" href={localizePath(locale,"/partners")}>{ar?"اعرف تفاصيل الشراكة":"Explore agency partnership"}<ArrowUpRight size={17}/></Link></div>
    <div className="brand-card p-7"><p className="text-sm font-bold text-[var(--ui-link)]">{ar?"طريقة تسليم واضحة":"What the pilot covers"}</p><div className="mt-6 space-y-4">{(ar?["Ticket واضح ومعايير قبول","Pull Request قابل للمراجعة","اختبارات مناسبة للتغيير","توثيق وتسليم متفق عليه"]:["One ticket with acceptance criteria","Reviewable pull request","Relevant tests","Documented handover"]).map(t=><p key={t} className="flex gap-3 border-b border-[var(--card-border)] pb-3 text-sm font-semibold last:border-0"><CheckCircle2 className="shrink-0 text-[var(--ui-link)]" size={17}/>{t}</p>)}</div></div>
   </div>
  </section>
  <section className="section-pad brand-surface">
   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="brand-eyebrow">{ar?"المعرفة":"Insights"}</p><h2 className="brand-heading mt-4">{ar?"افهم قرارك قبل الاستثمار.":"Read before you invest."}</h2></div><Link href={localizePath(locale,"/insights")} className="inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)]">{ar?"كل المقالات":"All insights"}<ArrowUpRight size={16}/></Link></div>
    <div className="mt-9 grid gap-5 md:grid-cols-3">{insights.slice(0,3).map(a=><Link key={a.slug} href={localizePath(locale,"/insights/"+a.slug)} className="brand-card group flex flex-col p-6"><span className="text-xs font-bold text-[var(--ui-link)]">{a.category[locale]}</span><h3 className="mt-4 text-lg font-black leading-8">{a.title[locale]}</h3><p className="brand-body mt-3 flex-1 text-sm">{a.description[locale]}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)]">{ar?"اقرأ المقال":"Read article"}<ArrowUpRight size={16}/></span></Link>)}</div>
   </div>
  </section>
  <section className="brand-dark bg-[linear-gradient(115deg,#06162b,#124473)] py-16">
   <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
    <div><p className="brand-eyebrow">{ar?"ابدأ الخطوة الجاية":"Let's talk"}</p><h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">{ar?"عندك مشروع؟ خلّينا نفهمه الأول.":"Let's build your next step together."}</h2><p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300">{ar?"احكي لنا نوع نشاطك والتحدي اللي عايز تحله، ونرجعلك بخطوة مناسبة ونطاق واضح.":"Tell us about the workflow you want to improve, and we'll help identify a practical scope."}</p></div>
    <div className="flex flex-col gap-3 sm:flex-row"><Link href={localizePath(locale,"/contact")} className="brand-button">{ar?"ناقش مشروعك":"Discuss a project"}<ArrowUpRight size={17}/></Link><Link href={localizePath(locale,"/offers")} className="brand-button-outline">{ar?"شوف الباقات":"View packages"}</Link></div>
   </div>
  </section>
 </>;
}
