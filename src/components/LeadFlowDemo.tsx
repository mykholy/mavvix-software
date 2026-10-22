"use client";

import { useState } from "react";
import { ArrowRight, Check, CheckCircle2, MessageCircle, RotateCcw, UserRoundCheck, CalendarDays, ShieldCheck, CircleCheckBig } from "lucide-react";
import type { Locale } from "@/lib/types";

type Stage = 0 | 1 | 2 | 3;
type LeadStatus = "new" | "contacted" | "qualified" | "closed";
type Choice = "foundation" | "design" | "programming";
type Attendance = "online" | "onsite";

const courses: {id:Choice;ar:string;en:string}[]=[
  {id:"foundation",ar:"تأسيس وتدريب",en:"Foundations & training"},
  {id:"design",ar:"تصميم وجرافيك",en:"Design & graphics"},
  {id:"programming",ar:"برمجة وتطوير",en:"Programming & development"},
];
const modes: {id:Attendance;ar:string;en:string}[]=[
  {id:"online",ar:"أونلاين",en:"Online"},
  {id:"onsite",ar:"حضور في المركز",en:"At the center"},
];
const states:{id:LeadStatus;ar:string;en:string}[]=[
  {id:"new",ar:"جديد",en:"New"},
  {id:"contacted",ar:"تم التواصل",en:"Contacted"},
  {id:"qualified",ar:"مهتم ومؤهل",en:"Qualified"},
  {id:"closed",ar:"تم إغلاق المتابعة",en:"Closed"},
];

export function LeadFlowDemo({locale}:{locale:Locale}){
 const ar=locale==="ar";
 const [stage,setStage]=useState<Stage>(0);
 const [course,setCourse]=useState<Choice|null>(null);
 const [attendance,setAttendance]=useState<Attendance|null>(null);
 const [status,setStatus]=useState<LeadStatus>("new");

 function reset(){
  setStage(0);setCourse(null);setAttendance(null);setStatus("new");
 }
 const chosenCourse=courses.find(x=>x.id===course);
 const chosenMode=modes.find(x=>x.id===attendance);
 const currentStatus=states.find(x=>x.id===status);

 return (
 <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]" data-testid="lead-flow-demo">
  <section className="brand-card overflow-hidden" aria-label={ar?"محاكاة استفسار طالب":"Student inquiry simulation"}>
   <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--card-border)] bg-[var(--surface-secondary)] px-5 py-4">
    <div className="flex items-center gap-2"><MessageCircle size={21} className="text-[var(--ui-link)]"/>
     <div><h2 className="font-black">{ar?"استقبال استفسار جديد":"A new inquiry"}</h2><p className="text-xs text-[var(--ui-muted)]">{ar?"رحلة تسجيل الطلب ومتابعته":"Inquiry intake and follow-up"}</p></div>
    </div>
    <span className="rounded-full bg-[var(--surface-accent)] px-3 py-1.5 text-xs font-black text-[var(--accent-label)]" lang="en">INTERACTIVE</span>
   </div>
   <div className="p-5 sm:p-7">
    <p className="mb-6 text-xs font-bold uppercase tracking-wider text-[var(--ui-link)]">{ar? "خطوات استقبال العميل" : "Customer intake steps"} — {Math.min(stage+1,4)}/4</p>
    <div className="grid grid-cols-4 gap-2" aria-hidden="true">
     {[0,1,2,3].map(i=><div key={i} className={"h-2 rounded-full "+(stage>=i?"bg-blue-600":"bg-[var(--surface-deep)]")}/>)}
    </div>
    <div aria-live="polite" aria-atomic="true" className="min-h-[255px] pt-8">
     {stage===0?<div>
      <p className="mb-2 text-sm text-[var(--ui-muted)]">{ar?"أهلًا بيك!":"Welcome!"}</p>
      <h3 className="text-xl font-black">{ar?"عايز تستفسر عن كورس إيه؟":"Which course are you interested in?"}</h3>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
       {courses.map(opt=><button key={opt.id} type="button" onClick={()=>{setCourse(opt.id);setStage(1);}} className="flex min-h-13 items-center justify-between gap-2 rounded-xl border border-[var(--card-border)] bg-[var(--surface-secondary)] px-4 py-3 text-start text-sm font-bold transition hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-blue-600">
        {ar?opt.ar:opt.en}<ArrowRight size={15} className="shrink-0 text-[var(--ui-link)]"/>
       </button>)}
      </div>
     </div>:null}
     {stage===1?<div>
      <h3 className="text-xl font-black">{ar?"تفضّل تحضر إزاي؟":"How would you like to attend?"}</h3>
      <p className="brand-body mt-2 text-sm">{ar?"الكورس المختار: ":"Selected course: "}{chosenCourse?.[locale]}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
       {modes.map(opt=><button key={opt.id} type="button" onClick={()=>{setAttendance(opt.id);setStage(2);}} className="flex min-h-14 items-center justify-between rounded-xl border border-[var(--card-border)] bg-[var(--surface-secondary)] px-4 py-3 text-sm font-bold hover:border-blue-500">
        {ar?opt.ar:opt.en}<Check size={16} className="text-[var(--ui-link)]"/>
       </button>)}
      </div>
      <button type="button" onClick={()=>setStage(0)} className="mt-6 text-sm font-bold text-[var(--ui-link)] hover:underline">{ar?"رجوع":"Back"}</button>
     </div>:null}
     {stage===2?<div>
      <h3 className="text-xl font-black">{ar?"راجع تفاصيل الاستفسار":"Review inquiry details"}</h3>
      <p className="brand-body mt-2 text-sm">{ar?"البيانات هنا محلية داخل المتصفح؛ مش بنطلب رقم موبايل أو نرسل معلومات شخصية.":"This walkthrough stays in your browser. No phone number or personal data is collected."}</p>
      <div className="mt-5 space-y-2 rounded-xl border border-[var(--card-border)] bg-[var(--surface-secondary)] p-4 text-sm">
       <p><strong>{ar?"الاسم: ":"Name: "}</strong>{ar?"عميل جديد":"New customer"}</p>
       <p><strong>{ar?"البرنامج: ":"Course: "}</strong>{chosenCourse?.[locale]}</p>
       <p><strong>{ar?"الحضور: ":"Attendance: "}</strong>{chosenMode?.[locale]}</p>
      </div>
      <button type="button" onClick={()=>{setStatus("new");setStage(3);}} className="brand-button mt-5 w-full">
       <CheckCircle2 size={18}/>{ar?"أضف الاستفسار للمتابعة":"Add to follow-up board"}
      </button>
      <button type="button" onClick={()=>setStage(1)} className="mt-4 block text-sm font-bold text-[var(--ui-link)] hover:underline">{ar?"رجوع":"Back"}</button>
     </div>:null}
     {stage===3?<div>
      <div className="flex size-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-800"><CircleCheckBig size={25}/></div>
      <h3 className="mt-4 text-xl font-black">{ar?"الاستفسار ظهر في لوحة المتابعة":"The inquiry is now on the follow-up board"}</h3>
      <p className="brand-body mt-2 text-sm">{ar?"غيّر حالة الطلب من لوحة المتابعة وشوف إزاي الموظف يقدر ينظم الخطوة التالية. مفيش بيانات اتحفظت على سيرفر.":"Update its status in the panel to see the follow-up workflow. No data is saved to a server."}</p>
      <button type="button" onClick={reset} className="brand-button-outline mt-5"><RotateCcw size={16}/>{ar?"ابدأ تجربة جديدة":"Start again"}</button>
     </div>:null}
    </div>
   </div>
  </section>
  <section className="brand-card overflow-hidden" aria-label={ar?"لوحة متابعة الاستفسارات":"Inquiry follow-up board"}>
   <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--card-border)] bg-[var(--surface-secondary)] px-5 py-4">
    <div className="flex items-center gap-2"><UserRoundCheck size={21} className="text-[var(--ui-link)]"/>
     <h2 className="font-black">{ar?"لوحة متابعة العملاء":"Lead follow-up panel"}</h2>
    </div>
    <span className="rounded-lg border border-[var(--card-border)] px-3 py-1.5 text-xs font-bold text-[var(--ui-muted)]">{ar?"عرض تفاعلي":"Interactive view"}</span>
   </div>
   <div className="p-5 sm:p-7">
    {stage!==3?<div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-[var(--card-border)] bg-[var(--surface-secondary)] px-6 text-center">
      <CalendarDays size={30} className="text-[var(--ui-link)]"/>
      <p className="mt-4 font-black">{ar?"لا توجد استفسارات بعد":"No inquiries yet"}</p>
      <p className="brand-body mt-2 text-sm">{ar?"اختار البرنامج وطريقة الحضور لإضافة الاستفسار للوحة.":"Select a course and attendance format to add an inquiry to the board."}</p>
    </div>:<div aria-live="polite" className="rounded-xl border border-[var(--card-border)] bg-[var(--surface-secondary)] p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
       <div><p className="text-xs font-bold text-[var(--ui-muted)]">LEAD-001</p><h3 className="mt-2 text-xl font-black">{ar?"عميل جديد":"New customer"}</h3></div>
       <span className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-black text-blue-800">{currentStatus?.[locale]}</span>
      </div>
      <p className="mt-4 text-sm leading-7 text-[var(--ui-muted)]">{chosenCourse?.[locale]} · {chosenMode?.[locale]}</p>
      <p className="mt-6 mb-3 text-sm font-black">{ar?"غيّر حالة المتابعة":"Update follow-up status"}</p>
      <div className="grid grid-cols-2 gap-2">
       {states.map(opt=><button key={opt.id} type="button" aria-pressed={status===opt.id} onClick={()=>setStatus(opt.id)} className={"min-h-12 rounded-lg border px-3 py-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-blue-600 "+(status===opt.id?"border-blue-600 bg-blue-600 text-white":"border-[var(--card-border)] bg-[var(--card)] text-[var(--foreground)] hover:border-blue-500")}>{opt[locale]}</button>)}
      </div>
    </div>}
    <div className="mt-6 flex items-start gap-3 rounded-xl border border-[var(--card-border)] p-4 text-xs leading-6 text-[var(--ui-muted)]">
      <ShieldCheck size={19} className="mt-1 shrink-0 text-[var(--ui-link)]"/>
      <span>{ar?"التغييرات هنا للعرض داخل متصفحك فقط، ولا يتم حفظ طلبات أو إرسال رسائل حقيقية.":"Changes in this interactive walkthrough stay in your browser; no requests are saved or messages sent."}</span>
    </div>
   </div>
  </section>
 </div>
 );
}
