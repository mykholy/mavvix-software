import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageCircle, ArrowLeftRight, CalendarDays } from "lucide-react";
import type { Locale } from "@/lib/types";
import { localizePath } from "@/lib/i18n";
import { getDictionary } from "@/data/dictionary";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

const candidate="/images/mavvix/00-homepage/home-hero-egypt-business-team.webp";
const heroPhoto=existsSync(join(process.cwd(),"public",candidate.slice(1)))?candidate:"https://images.unsplash.com/photo-1770425616829-61d6912705ad?auto=format&fit=crop&w=1600&q=85";

export function Hero({locale}:{locale:Locale}) {
 const ar=locale==="ar";
 const dict=getDictionary(locale);
 return <section className="brand-dark brand-hero relative isolate overflow-hidden">
   <div aria-hidden="true" className="brand-hero-grid pointer-events-none absolute inset-0"/>
   <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:min-h-[620px] lg:grid-cols-[.98fr_1.02fr] lg:gap-12 lg:px-8 lg:py-24">
     <div className="relative z-10">
      <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-cyan-200"><span className="size-1.5 rounded-full bg-teal-300"/>{ar?"مواقع • متاجر • أنظمة • أتمتة":"SOFTWARE TODAY. A SMARTER TOMORROW."}</p>
      <h1 className="mt-6 max-w-2xl text-[clamp(2.45rem,4.1vw,4.2rem)] font-black leading-[1.3] tracking-tight text-white">
        {ar?<>موقع يشرح عرضك، <span className="brand-gradient-text">استفسارات ما تضيعش</span>، ونظام ينظّم شغلك.</>:<>Websites that win trust. <span className="brand-gradient-text">Workflows that keep leads moving.</span></>}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
       {ar?"نصمم صفحة أو متجرًا يقود لطلب واضح، ونربط الحجز والاستفسار بمتابعة لها مسؤول وحالة. من أول زيارة العميل لحد تسليم بياناته للفريق، بخطوات قابلة للاختبار.":"A clear offer, a tested inquiry journey and an accountable staff handoff. We build business websites, stores and integrations around what your customers and team actually do."}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
       <Link href={localizePath(locale,"/contact")} className="brand-button">{ar?"اطلب خطة بداية لمشروعك":"Get a scoped starting plan"}<ArrowUpRight size={17}/></Link>
       <TrackedWhatsAppLink locale={locale} intent="general" source="hero_whatsapp" className="brand-button-outline"><MessageCircle size={18}/>{dict.common.talkWhatsapp}</TrackedWhatsAppLink>
      </div>
      <div className="mt-9 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/15 pt-5">
       {(ar?["نطاق واضح","تنفيذ قابل للمراجعة","تسليم وتوثيق"]:["Clear scope","Reviewable work","Documented handover"]).map(t=><span key={t} className="flex items-center gap-2 text-xs font-semibold text-slate-300"><CheckCircle2 size={16} className="text-cyan-300"/>{t}</span>)}
      </div>
     </div>
     <div className="relative mx-auto w-full max-w-[670px]">
       <div className="relative isolate h-[440px] overflow-hidden rounded-[1.7rem] border border-white/20 shadow-[0_35px_95px_rgba(0,0,0,.4)] sm:h-[510px]">
         <Image src={heroPhoto} alt={ar?"مساحة عمل احترافية حديثة تمثل بيئة الشركات":"Modern workplace architecture as a technology services visual"} fill priority sizes="(max-width:1024px) 100vw,50vw" className="object-cover"/>
         <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#06162d]/95 via-[#0b2344]/35 to-[#051326]/10"/>
         <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
           <div className="rounded-2xl border border-white/30 bg-[#08182b]/85 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
             <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">{ar?"رحلة العميل بشكل أوضح":"A connected customer journey"}</p>
             <div className="mt-5 grid grid-cols-3 gap-3">
               <div><MessageCircle size={19} className="text-cyan-300"/><h2 className="mt-2 text-sm font-bold text-white">{ar?"استفسار":"Inquiry"}</h2><p className="mt-1 text-xs leading-5 text-slate-300">{ar?"موقع أو إعلان":"Website or ad"}</p></div>
               <div><ArrowLeftRight size={19} className="text-cyan-300"/><h2 className="mt-2 text-sm font-bold text-white">{ar?"متابعة":"Follow-up"}</h2><p className="mt-1 text-xs leading-5 text-slate-300">{ar?"بيانات ومسؤول":"Owner and status"}</p></div>
               <div><CalendarDays size={19} className="text-cyan-300"/><h2 className="mt-2 text-sm font-bold text-white">{ar?"خطوة تالية":"Next step"}</h2><p className="mt-1 text-xs leading-5 text-slate-300">{ar?"حجز أو طلب":"Booking or order"}</p></div>
             </div>
           </div>
         </div>
       </div>
       <p className="mt-3 text-center text-xs text-slate-400">{ar?"تصور بصري ومسار عمل توضيحيان، وليسا لوحة نظام عميل منشور":"Illustrative photo and workflow; not a client dashboard."}</p>
     </div>
   </div>
 </section>;
}
