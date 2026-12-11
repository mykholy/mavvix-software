"use client";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, ArrowUpRight, ShieldCheck, AlertCircle } from "lucide-react";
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
 const [error,setError]=useState("");
 const key=useRef({body:"",id:""});
 const lock=useRef(false);
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault(); if(lock.current||state==="success") return;
  const f=new FormData(event.currentTarget);
  const get=(k:string)=>String(f.get(k)??"").trim();
  if(get("fax"))return;
  setFallback("");setError("");
  if(get("consent")!=="yes"){setError(ar?"يلزم تأكيد موافقتك على شروط التواصل والتعاون.":"Please confirm the contact and cooperation terms.");setState("error");return;}
  const context=growthContextSchema.safeParse({kind:"referral",region:get("region"),experience:get("experience"),role:get("role"),network:get("network"),consent:get("consent")==="yes"});
  if(!context.success){setError(ar?"راجع الدولة والخبرة وطريقة التعاون ووصف شبكة علاقاتك (10 أحرف على الأقل).":"Check your region, experience, role and network description (at least 10 characters).");setState("error");return;}
  const description=[ "REFERRAL_PARTNER_APPLICATION", "Region: "+get("region"), "Experience: "+get("experience"), "Role: "+get("role"), "Network: "+get("network"), "Commission-only cooperation acknowledged."].join("\n");
  const input={locale,name:get("name"),phone:get("phone"),email:get("email"),businessType:"Referral partner",requestedService:"Referral partner application",description,preferredContact:ar?"واتساب":"WhatsApp",attribution:rememberLeadAttribution()};
  const parsed=contactLeadSchema.safeParse(input);
  if(!parsed.success){setError(ar?"راجع الاسم ورقم التواصل والبريد الإلكتروني إن وجد.":"Check your name, phone and optional email address.");setState("error");return;}
  setFallback(createWhatsAppHref([ar?"طلب الانضمام لبرنامج شركاء Mavvix":"Mavvix referral partner application",get("name"),get("phone"),description].join("\n")));
  const body=JSON.stringify({...parsed.data,growthContext:context.data,fax:""});
  lock.current=true;setState("sending");
  try {
   // Establish the signed visitor cookie before the first POST, even on a direct landing page.
   const readiness=await fetch("/api/leads",{cache:"no-store",credentials:"same-origin",signal:AbortSignal.timeout(7000)});
   if(!readiness.ok||(await readiness.json()).enabled!==true)throw new Error("intake unavailable");
   if(key.current.body!==body) key.current={body,id:crypto.randomUUID()};
   const res=await fetch("/api/leads",{method:"POST",headers:{"Content-Type":"application/json","Idempotency-Key":key.current.id},body,signal:AbortSignal.timeout(15000)});
   if(!res.ok) throw new Error("intake unavailable");
   const result=await res.json();
   if(result.ok!==true||typeof result.requestId!=="string"||!result.requestId) throw new Error("missing receipt");
   setReceipt(result.requestId);setState("success");
   trackEvent("referral_application_success",{locale,kind:"referral_partner"});
  }catch{setError(ar?"لم نتمكن من تأكيد الاستلام. حاول مرة أخرى بنفس البيانات، أو أرسل الطلب يدويًا عبر واتساب.":"We could not confirm receipt. Retry with the same details, or send your application manually through WhatsApp.");setState("error");}finally{lock.current=false;}
 }
 const fields=[{name:"name",label:ar?"الاسم":"Name",type:"text",max:100},{name:"phone",label:ar?"رقم التواصل / واتساب":"Contact phone",type:"tel",max:32},{name:"email",label:ar?"البريد (اختياري)":"Email (optional)",type:"email",max:150},{name:"region",label:ar?"الدولة والمحافظة":"Country / region",type:"text",max:100}];
 const selectFields=[{name:"experience",label:ar?"خبرتك":"Experience",options:ar?["تسويق أو مبيعات","وكالة أو مستقل","علاقات بأصحاب الأنشطة","لا توجد خبرة سابقة"]:["Marketing or sales","Agency or freelancer","Business network","No prior experience"]},{name:"role",label:ar?"طريقة التعاون":"Preferred role",options:ar?["إحالة عملاء","إحالة ومتابعة وإغلاق"]:["Referral only","Referral and closing"]}];
 return <form onSubmit={submit} data-clarity-mask="true" className="brand-card min-w-0 p-4 sm:p-8" aria-labelledby="referral-form-title" aria-describedby="referral-form-description">
 <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--ui-link)]"><ShieldCheck size={17} aria-hidden="true"/> {ar?"تسجيل خاص · مراجعة بشرية":"Private application · Human review"}</div>
 <h2 id="referral-form-title" className="text-2xl font-black">{ar?"قدم طلب الانضمام":"Apply to join"}</h2>
 <p id="referral-form-description" className="mt-2 text-sm leading-7 text-[var(--ui-muted)]">{ar?"هنراجع طلبك ونتواصل معاك لو التعاون مناسب. التسجيل لا يعني القبول.":"We review applications for fit. Submission does not guarantee acceptance."}</p>
 <fieldset disabled={state==="sending"||state==="success"} className="mt-6 min-w-0 space-y-5"><legend className="sr-only">{ar?"بيانات طلب الشراكة":"Partner application details"}</legend>
 <div hidden aria-hidden="true"><label>Fax<input name="fax" tabIndex={-1} autoComplete="off"/></label></div>
 <div className="flex items-center gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#E4EDFF] text-[#124DAD] text-sm font-black">01</span><h3 className="font-black">{ar?"بياناتك وطريقة التعاون":"Your details and cooperation"}</h3></div>
 <div className="grid gap-4 sm:grid-cols-2">{fields.map(f=><label key={f.name} className="block text-sm font-bold">{f.label}<input name={f.name} type={f.type} required={f.name!=="email"} maxLength={f.max} minLength={f.name==="phone"?6:f.name==="name"||f.name==="region"?2:undefined} autoComplete={f.name==="name"?"name":f.name==="phone"?"tel":f.name==="email"?"email":"address-level1"} dir={f.name==="phone"||f.name==="email"?"ltr":"auto"} className="form-field mt-2 w-full"/></label>)}
 {selectFields.map(f=><label key={f.name} className="block text-sm font-bold">{f.label}<select name={f.name} aria-label={f.label} required defaultValue="" className="form-field mt-2 w-full"><option value="" disabled>{ar?"اختار":"Choose"}</option>{f.options.map(o=><option key={o}>{o}</option>)}</select></label>)}</div>
 <div className="flex items-center gap-3 border-t border-[var(--card-border)] pt-5"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#E4EDFF] text-[#124DAD] text-sm font-black">02</span><h3 className="font-black">{ar?"شبكة علاقاتك والموافقة":"Your network and consent"}</h3></div>
 <label className="block text-sm font-bold">{ar?"ما القطاعات اللي تقدر توصل لأصحابها؟":"Which business sectors can you reach?"}<textarea name="network" required minLength={10} maxLength={900} className="form-field mt-2 min-h-28 w-full"/></label>
 <label className="flex items-start gap-3 rounded-xl border border-[var(--card-border)] p-4 text-sm leading-7"><input name="consent" type="checkbox" value="yes" required className="mt-2 size-5 shrink-0 accent-[#1667F5]"/><span>{ar?"أوافق على استخدام بياناتي لمراجعة الطلب والتواصل معي، وأفهم أن التعاون بالعمولة وليس راتبًا ثابتًا أو دخلًا مضمونًا.":"I agree to use of my details to review and respond to my application. Cooperation is commission-based, not a salary or guaranteed income."}</span></label>
 <p className="text-xs leading-6 text-[var(--ui-muted)]">{ar?"لا ترسل بيانات أو أرقام عملاء آخرين أو معلومات سرية في هذه المرحلة.":"Do not include third-party client contacts or confidential information."}</p>
 <button type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0954D5] px-5 py-3 font-bold text-white disabled:opacity-60">{state==="sending"?(ar?"جاري الإرسال...":"Submitting..."):(ar?"إرسال طلب الانضمام":"Submit application")}<ArrowUpRight size={17} aria-hidden="true"/></button>
 </fieldset>
 {state==="success"&&<p role="status" className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"><CheckCircle2 size={20} className="shrink-0" aria-hidden="true"/><span>{ar?"تم استلام طلبك للمراجعة.":"Application received for review."} <span dir="ltr" className="mt-1 block break-all font-bold">{receipt}</span></span></p>}
 {state==="error"&&<div role="alert" className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-900"><AlertCircle size={20} className="mt-1 shrink-0" aria-hidden="true"/><div>{error} {fallback&&<a href={fallback} target="_blank" rel="noopener noreferrer" className="mt-2 block font-bold underline">{ar?"أرسل بنفسك على واتساب":"Send manually via WhatsApp"}</a>}</div></div>}
 </form>;
}
