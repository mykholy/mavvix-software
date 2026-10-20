import { ArrowUpRight, CheckCircle2, MessageCircle, CalendarDays, UserRoundCheck, ClipboardList, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/types";
import { localizePath } from "@/lib/i18n";
import { getDictionary } from "@/data/dictionary";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

export function Hero({locale}:{locale:Locale}) {
  const ar=locale==="ar";
  const dict=getDictionary(locale);
  const flow=[
    { icon:MessageCircle, label:ar?"استفسار جديد":"New inquiry",tag:ar?"من الموقع أو الإعلان":"Website or campaign",shade:"bg-blue-100 text-blue-700"},
    { icon:ClipboardList, label:ar?"تسجيل البيانات":"Capture details",tag:ar?"مسار واحد منظم":"Structured intake",shade:"bg-sky-100 text-sky-700"},
    { icon:UserRoundCheck, label:ar?"تأهيل ومتابعة":"Qualify & follow up",tag:ar?"مسؤول وحالة واضحة":"Status and owner",shade:"bg-teal-100 text-teal-700"},
    { icon:CalendarDays, label:ar?"خطوة تالية":"Next action",tag:ar?"حجز أو تواصل":"Booking or call",shade:"bg-indigo-100 text-indigo-700"},
  ];
  return (
    <section className="brand-dark brand-hero relative isolate overflow-hidden">
      <div aria-hidden="true" className="brand-hero-grid pointer-events-none absolute inset-0"/>
      <div aria-hidden="true" className="pointer-events-none absolute -end-28 -top-24 size-[32rem] rounded-full bg-blue-600/10 blur-3xl"/>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:min-h-[630px] lg:grid-cols-[.94fr_1.06fr] lg:gap-12 lg:px-8 lg:py-24">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-cyan-200">
            <span className="size-1.5 rounded-full bg-teal-300"/>{ar?"تكنولوجيا تفهم شغلك":"SOFTWARE TODAY. A SMARTER TOMORROW."}
          </p>
          <h1 className="mt-6 max-w-2xl text-[clamp(2.3rem,4.5vw,4.3rem)] font-black leading-[1.17] tracking-tight text-white">
            {ar?<>حلول رقمية <span className="brand-gradient-text">تطوّر شغلك</span> وتسهّل متابعة عملائك.</>:<>Digital solutions for a <span className="brand-gradient-text">smarter business.</span></>}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            {ar?"نبني مواقع ومتاجر وأنظمة، ونربط الاستفسارات والحجوزات والمتابعة بأدوات تناسب طريقة تشغيل شركتك. من غير تعقيد أو وعود غير واقعية.":"We build websites, stores and business systems, and connect inquiries, bookings and follow-ups to workflows that fit how your team operates."}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={localizePath(locale,"/contact")} className="brand-button">{ar?"ناقش مشروعك":"Discuss your project"}<ArrowUpRight size={17} aria-hidden="true"/></Link>
            <TrackedWhatsAppLink locale={locale} intent="general" source="hero_whatsapp" className="brand-button-outline"><MessageCircle size={18} aria-hidden="true"/>{dict.common.talkWhatsapp}</TrackedWhatsAppLink>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-6">
            {(ar?["نطاق عمل واضح","مراحل تسليم قابلة للمراجعة","تكامل مع أدواتك الحالية"]:["Clear project scope","Reviewable delivery milestones","Integrate existing tools"]).map(item=><span className="flex items-center gap-2 text-xs font-semibold text-slate-300" key={item}><CheckCircle2 size={15} className="text-cyan-300"/>{item}</span>)}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[670px] py-7">
          <div className="brand-device relative mx-auto max-w-[600px]">
            <div className="flex items-center gap-1.5 px-1 pb-3"><span className="size-2 rounded-full bg-[#ff7474]"/><span className="size-2 rounded-full bg-[#ffd36a]"/><span className="size-2 rounded-full bg-[#4cd6ae]"/><span className="ms-auto text-[10px] font-medium tracking-widest text-slate-400">MAVVIX • WORKFLOW PREVIEW</span></div>
            <div className="brand-device-screen">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                <div className="flex items-center gap-2"><span className="size-6 rounded-md bg-gradient-to-tr from-[#1468f4] to-[#12d1c0]"/><span className="text-sm font-black">Mavvix <span className="text-slate-500">Flow</span></span></div>
                <span className="rounded-full bg-blue-50 px-2 py-1 text-[9px] font-bold text-blue-800">{ar?"عرض توضيحي":"Concept example"}</span>
              </div>
              <div className="grid gap-4 p-4 sm:grid-cols-[minmax(110px,.32fr)_1fr] sm:p-5">
                <div className="hidden flex-col gap-2 border-e border-slate-100 pe-3 sm:flex">
                  {(ar?["نظرة عامة","الاستفسارات","المتابعات","الإعدادات"]:["Overview","Inquiries","Follow-ups","Settings"]).map((t,i)=><div key={t} className={"rounded-lg px-3 py-2 text-xs font-semibold "+(i===1?"bg-blue-50 text-blue-700":"text-slate-500")}>{t}</div>)}
                </div>
                <div>
                  <p className="text-base font-black">{ar?"رحلة العميل، بشكل أوضح":"A clearer customer journey"}</p>
                  <p className="mt-1 text-[11px] text-slate-500">{ar?"مثال توضيحي على خطوات المتابعة":"Illustrative workflow — not client data"}</p>
                  <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">{flow.map((item,i)=>{
                    const Icon=item.icon;
                    return <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3.5">
                      <span className={"inline-flex size-8 items-center justify-center rounded-lg "+item.shade}><Icon size={16} aria-hidden="true"/></span>
                      <p className="mt-3 text-[11px] font-black leading-5 sm:text-sm">{item.label}</p>
                      <p className="mt-1 text-[10px] leading-4 text-slate-500">{item.tag}</p>
                      <span className="mt-2 block text-[10px] font-bold text-slate-400">0{i+1}</span>
                    </div>;
                  })}</div>
                  <div className="mt-4 flex items-center gap-3 rounded-lg border border-blue-100 bg-blue-50 p-3">
                    <ShieldCheck size={18} className="shrink-0 text-blue-600" aria-hidden="true"/>
                    <p className="text-[11px] font-semibold text-blue-900">{ar?"كل خطوة لها مسؤول وإجراء واضح":"A responsible owner and next action for every step"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="mx-auto h-3 w-[105%] max-w-[640px] rounded-b-[2rem] border border-white/15 bg-gradient-to-b from-slate-400 to-slate-700 shadow-2xl"/>
          <p className="mt-6 text-center text-[11px] text-slate-400">{ar?"واجهة توضيحية لمفهوم تنظيم الاستفسارات، وليست منتجًا لعميل":"Illustrative UI concept, not a customer deployment"}</p>
        </div>
      </div>
    </section>
  );
}
