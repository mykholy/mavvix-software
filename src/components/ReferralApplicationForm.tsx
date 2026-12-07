"use client";
import { useRef, useState, type FormEvent } from "react";
import { contactLeadSchema, growthContextSchema } from "@/lib/validation";
import { rememberLeadAttribution } from "@/lib/lead-attribution";
import { createWhatsAppHref } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/tracking";
import type { Locale } from "@/lib/types";

export function ReferralApplicationForm({locale}:{locale:Locale}) {
 const ar=locale==="ar";
 const [state,setState]=useState<"idle"|"sending"|"success"|"error">("idle");
 const [receipt,setReceipt]=useState("");
 const [fallback,setFallback]=useState("");
 const key=useRef({body:"",id:""});
 const lock=useRef(false);
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault(); if(lock.current||state==="success") return;
  const f=new FormData(event.currentTarget);
  const get=(k:string)=>String(f.get(k)??"").trim();
  if(get("fax")||get("consent")!=="yes") return;
  setFallback("");
  const context=growthContextSchema.safeParse({kind:"referral",region:get("region"),experience:get("experience"),role:get("role"),network:get("network"),consent:get("consent")==="yes"});
  if(!context.success){setState("error");return;}
  const description=[ "REFERRAL_PARTNER_APPLICATION", "Region: "+get("region"), "Experience: "+get("experience"), "Role: "+get("role"), "Network: "+get("network"), "Commission-only cooperation acknowledged."].join("\n");
  const input={locale,name:get("name"),phone:get("phone"),email:get("email"),businessType:"Referral partner",requestedService:"Referral partner application",description,preferredContact:ar?"واتساب":"WhatsApp",attribution:rememberLeadAttribution()};
  const parsed=contactLeadSchema.safeParse(input);
  if(!parsed.success){setState("error");return;}
  setFallback(createWhatsAppHref([ar?"طلب الانضمام لبرنامج شركاء Mavvix":"Mavvix referral partner application",get("name"),get("phone"),description].join("\n")));
  const body=JSON.stringify({...parsed.data,growthContext:context.data,fax:""});
  if(key.current.body!==body) key.current={body,id:crypto.randomUUID()};
  lock.current=true;setState("sending");
  try {
   const res=await fetch("/api/leads",{method:"POST",headers:{"Content-Type":"application/json","Idempotency-Key":key.current.id},body,signal:AbortSignal.timeout(15000)});
   if(!res.ok) throw new Error("intake unavailable");
   const result=await res.json();
   if(result.ok!==true||typeof result.requestId!=="string"||!result.requestId) throw new Error("missing receipt");
   setReceipt(result.requestId);setState("success");
   trackEvent("referral_application_success",{locale,kind:"referral_partner"});
  }catch{setState("error");}finally{lock.current=false;}
 }
 const fields=[{name:"name",label:ar?"الاسم":"Name",type:"text",max:100},{name:"phone",label:ar?"رقم التواصل / واتساب":"Contact phone",type:"tel",max:32},{name:"email",label:ar?"البريد (اختياري)":"Email (optional)",type:"email",max:150},{name:"region",label:ar?"الدولة والمحافظة":"Country / region",type:"text",max:100}];
 const selectFields=[{name:"experience",label:ar?"خبرتك":"Experience",options:ar?["تسويق أو مبيعات","وكالة أو مستقل","علاقات بأصحاب الأنشطة","لا توجد خبرة سابقة"]:["Marketing or sales","Agency or freelancer","Business network","No prior experience"]},{name:"role",label:ar?"طريقة التعاون":"Preferred role",options:ar?["إحالة عملاء","إحالة ومتابعة وإغلاق"]:["Referral only","Referral and closing"]}];
 return <form onSubmit={submit} data-clarity-mask="true" className="brand-card p-5 sm:p-8">
 <h2 className="text-2xl font-black">{ar?"قدم طلب الانضمام":"Apply to join"}</h2>
 <p className="mt-2 text-sm leading-7 text-[var(--ui-muted)]">{ar?"هنراجع طلبك ونتواصل معاك لو التعاون مناسب. التسجيل لا يعني القبول.":"We review applications for fit. Submission does not guarantee acceptance."}</p>
 <fieldset disabled={state==="sending"||state==="success"} className="mt-6 space-y-5">
 <div hidden aria-hidden="true"><label>Fax<input name="fax" tabIndex={-1} autoComplete="off"/></label></div>
 <div className="grid gap-4 sm:grid-cols-2">{fields.map(f=><label key={f.name} className="block text-sm font-bold">{f.label}<input name={f.name} type={f.type} required={f.name!=="email"} maxLength={f.max} minLength={f.name==="phone"?6:undefined} className="form-field mt-2 w-full"/></label>)}
 {selectFields.map(f=><label key={f.name} className="block text-sm font-bold">{f.label}<select name={f.name} required defaultValue="" className="form-field mt-2 w-full"><option value="" disabled>{ar?"اختار":"Choose"}</option>{f.options.map(o=><option key={o}>{o}</option>)}</select></label>)}</div>
 <label className="block text-sm font-bold">{ar?"ما القطاعات اللي تقدر توصل لأصحابها؟":"Which business sectors can you reach?"}<textarea name="network" required minLength={10} maxLength={900} className="form-field mt-2 min-h-28 w-full"/></label>
 <label className="flex items-start gap-3 text-sm leading-7"><input name="consent" type="checkbox" value="yes" required className="mt-2"/><span>{ar?"أوافق على استخدام بياناتي لمراجعة الطلب والتواصل معي، وأفهم أن التعاون بالعمولة وليس راتبًا ثابتًا أو دخلًا مضمونًا.":"I agree to use of my details to review and respond to my application. Cooperation is commission-based, not a salary or guaranteed income."}</span></label>
 <p className="text-xs leading-6 text-[var(--ui-muted)]">{ar?"لا ترسل بيانات أو أرقام عملاء آخرين أو معلومات سرية في هذه المرحلة.":"Do not include third-party client contacts or confidential information."}</p>
 <button type="submit" className="min-h-12 w-full rounded-xl bg-[#1667F5] px-5 py-3 font-bold text-white disabled:opacity-60">{state==="sending"?(ar?"جاري الإرسال...":"Submitting..."):(ar?"إرسال طلب الانضمام":"Submit application")}</button>
 </fieldset>
 {state==="success"&&<p role="status" className="mt-4 rounded-xl border p-4 text-sm">{ar?"تم استلام طلبك للمراجعة.":"Application received for review."} <span dir="ltr">{receipt}</span></p>}
 {state==="error"&&<div role="alert" className="mt-4 rounded-xl border p-4 text-sm">{ar?"لم نتمكن من تأكيد الاستلام. راجع البيانات أو حاول مرة أخرى.":"Receipt could not be confirmed. Check your details or retry."} {fallback&&<a href={fallback} target="_blank" rel="noopener noreferrer" className="font-bold underline">{ar?"أرسل بنفسك على واتساب":"Send manually via WhatsApp"}</a>}</div>}
 </form>;
}
