"use client";
import { rememberLeadAttribution } from "@/lib/lead-attribution";

import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site";
import { trackEvent } from "@/lib/tracking";
import { Locale } from "@/lib/types";
import { createWhatsAppHref } from "@/lib/whatsapp";
import { partnerLeadSchema } from "@/lib/validation";

type Inquiry = {
  name: string;
  agency: string;
  email: string;
  website: string;
  need: string;
  model: string;
  timeline: string;
  brief: string;
};

const initial: Inquiry = {
  name: "", agency: "", email: "", website: "", need: "",
  model: "", timeline: "", brief: "",
};

const words = {
  en: {
    title: "Tell us about your agency",
    subtitle: "Share a brief, then choose WhatsApp or email to send it. We do not collect this form silently.",
    fields: { name:"Your name",agency:"Agency name",email:"Work email",website:"Agency website (optional)",need:"Main technical need",model:"Preferred arrangement",timeline:"When would you like to start?",brief:"Project or backlog overview" },
    placeholders: { name:"Jane Smith",agency:"Your agency",email:"jane@agency.com",website:"https://agency.com",brief:"What needs building or fixing? What stack is involved? What would count as a successful delivery?" },
    need: ["Laravel / PHP backend","API or third-party integration","Stability / performance","Ongoing backend capacity","Other / not sure yet"],
    model: ["Paid pilot","Defined project","Monthly reserved capacity","Not sure yet"],
    timeline: ["As soon as we agree scope","Within 2–4 weeks","Within 1–3 months","Exploring options"],
    select:"Choose an option",
    whatsapp:"Continue on WhatsApp",
    email:"Prepare an email",
    note:"Your details remain in your browser until you open WhatsApp or your email app. You need to press Send there to contact us. Do not include credentials or sensitive client information.",
    privacy:"By choosing a channel, you decide which details to share with Mavvix for replying to this partnership inquiry.",
    subject:"Agency partnership inquiry",
    messageTitle:"Hello Mavvix, I would like to discuss an agency delivery partnership.",
  },
  ar: {
    title: "احكِ لنا عن وكالتك",
    subtitle: "اكتب وصفًا مختصرًا، ثم اختر واتساب أو البريد لإرسال الرسالة. لا نحفظ النموذج تلقائيًا.",
    fields: { name:"الاسم",agency:"اسم الوكالة",email:"البريد المهني",website:"موقع الوكالة (اختياري)",need:"الاحتياج التقني",model:"طريقة التعاقد",timeline:"موعد البداية المناسب",brief:"وصف المشروع أو المهام المطلوبة" },
    placeholders: { name:"الاسم بالكامل",agency:"اسم الشركة",email:"name@agency.com",website:"https://agency.com",brief:"ما المطلوب تنفيذه أو إصلاحه؟ ما التقنيات الحالية؟ وكيف نعرف أن التسليم نجح؟" },
    need: ["Laravel / PHP Backend","تكامل API أو خدمة خارجية","أداء واستقرار النظام","قدرة تنفيذ مستمرة","أخرى / غير محدد"],
    model: ["مشروع تجريبي مدفوع","مشروع محدد","سعة هندسية شهرية","لم أحدد بعد"],
    timeline: ["بعد الاتفاق على النطاق","خلال 2–4 أسابيع","خلال 1–3 أشهر","أستكشف الخيارات"],
    select:"اختر من القائمة",
    whatsapp:"المتابعة على واتساب",
    email:"جهّز رسالة بريد",
    note:"تظل البيانات في متصفحك حتى تفتح واتساب أو برنامج البريد. يجب الضغط على إرسال هناك للتواصل معنا. لا تكتب كلمات مرور أو معلومات عملاء حساسة.",
    privacy:"عند اختيار وسيلة التواصل، أنت تختار البيانات التي سترسلها إلى Mavvix للرد على استفسار الشراكة.",
    subject:"استفسار شراكة تنفيذ",
    messageTitle:"مرحبًا مافكس، أود مناقشة شراكة تنفيذ تقني مع وكالتي.",
  },
} as const;

export function PartnerInquiryForm({ locale }: { locale: Locale }) {
  const [lead,setLead] = useState<Inquiry>(initial);
  const t = words[locale];
  const [leadApiEnabled, setLeadApiEnabled] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [fallbackHref, setFallbackHref] = useState("");
  const [requestId, setRequestId] = useState("");
  const requestIdRef = useRef("");
  const previousPayloadRef = useRef("");
  const [checking, setChecking] = useState(true);
  const [fax, setFax] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/leads", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : { enabled: false })
      .then((result: { enabled?: boolean }) => { if (active) setLeadApiEnabled(result.enabled === true); })
      .catch(() => { if (active) setLeadApiEnabled(false); })
      .finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, []);

  function change(key: keyof Inquiry, value: string) {
    setLead((current) => ({ ...current, [key]: value }));
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checking || sending || sent) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === "email" ? "email" : "whatsapp";
    const body = [
      t.messageTitle, "",
      "Name: " + lead.name,
      "Agency: " + lead.agency,
      "Email: " + lead.email,
      "Website: " + (lead.website || "-"),
      "Technical need: " + lead.need,
      "Engagement: " + lead.model,
      "Timeline: " + lead.timeline,
      "Brief: " + lead.brief,
      "",
      "Source: Mavvix Agency Partners",
    ].join("\n");
    const href = channel === "email"
      ? "mailto:" + siteConfig.email + "?subject=" + encodeURIComponent(t.subject) + "&body=" + encodeURIComponent(body)
      : createWhatsAppHref(body);
    const payload = partnerLeadSchema.safeParse({
      ...lead, locale, preferredChannel: channel,
      attribution: rememberLeadAttribution(),
    });
    setError("");
    setFallbackHref(href);
    if (!payload.success) {
      setError(locale === "ar" ? "راجع الحقول المطلوبة ووصف المشروع." : "Please check the required fields and project brief.");
      return;
    }
    if (!leadApiEnabled) {
      trackEvent("partner_inquiry_open", { locale, channel, source: "partners_page" });
      // Delivery requires the visitor to press Send in their own messaging app.
      window.location.assign(href);
      return;
    }
    setSending(true);
    try {
      const serialized = JSON.stringify(payload.data);
      if (!requestIdRef.current || previousPayloadRef.current !== serialized) { requestIdRef.current = crypto.randomUUID(); previousPayloadRef.current = serialized; }
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": requestIdRef.current },
        body: JSON.stringify({ ...payload.data, fax }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error("Agency lead intake unavailable");
      const result: { ok?: boolean; requestId?: string } = await response.json();
      if (!result.ok || !result.requestId) throw new Error("Missing storage receipt");
      setRequestId(result.requestId ?? "");
      setSent(true);
      trackEvent("lead_submit_success", { locale, source: "partners_page" });
      trackEvent("generate_lead", { locale, source: "partners_page" });
    } catch {
      setError(locale === "ar"
        ? "لم نتمكن من تأكيد استلام الطلب. أرسل التفاصيل بنفسك من الرابط التالي."
        : "We could not confirm receipt. You can send the details yourself using the link below.");
      trackEvent("lead_submit_error", { locale, source: "partners_page" });
    } finally {
      setSending(false);
    }
  }

  return <form onSubmit={send} data-clarity-mask="true" className="rounded-2xl border border-white/15 bg-[#111c2c] p-5 shadow-[0_24px_65px_rgba(0,0,0,0.25)] sm:p-8">
    <div hidden aria-hidden="true"><label>Fax<input name="fax" value={fax} onChange={e => setFax(e.target.value)} tabIndex={-1} autoComplete="off" /></label></div>
    <h3 className="text-2xl font-black text-white">{t.title}</h3>
    <p className="mt-3 text-sm leading-7 text-slate-300">{leadApiEnabled ? (locale === "ar" ? "أرسل بيانات وكالتك مباشرة إلى فريقنا، وحدد وسيلة التواصل المفضلة." : "Send your agency enquiry directly to our team and choose how you prefer to be contacted.") : t.subtitle}</p>
    <div className="mt-7 grid gap-5 sm:grid-cols-2">
      <Field label={t.fields.name}>
        <input autoComplete="name" name="name" className="form-field" required maxLength={100} placeholder={t.placeholders.name} value={lead.name} onChange={e=>change("name",e.target.value)}/>
      </Field>
      <Field label={t.fields.agency}>
        <input autoComplete="organization" name="agency" className="form-field" required maxLength={120} placeholder={t.placeholders.agency} value={lead.agency} onChange={e=>change("agency",e.target.value)}/>
      </Field>
      <Field label={t.fields.email}>
        <input type="email" autoComplete="email" name="email" className="form-field" required maxLength={150} placeholder={t.placeholders.email} value={lead.email} onChange={e=>change("email",e.target.value)}/>
      </Field>
      <Field label={t.fields.website}>
        <input type="url" autoComplete="url" name="website" className="form-field" maxLength={200} placeholder={t.placeholders.website} value={lead.website} onChange={e=>change("website",e.target.value)}/>
      </Field>
      <Field label={t.fields.need}>
        <select className="form-field" name="need" required value={lead.need} onChange={e=>change("need",e.target.value)}>
          <option value="" disabled>{t.select}</option>
          {t.need.map(item=><option key={item} value={item}>{item}</option>)}
        </select>
      </Field>
      <Field label={t.fields.model}>
        <select className="form-field" name="model" required value={lead.model} onChange={e=>change("model",e.target.value)}>
          <option value="" disabled>{t.select}</option>
          {t.model.map(item=><option key={item} value={item}>{item}</option>)}
        </select>
      </Field>
      <Field label={t.fields.timeline}>
        <select className="form-field" name="timeline" required value={lead.timeline} onChange={e=>change("timeline",e.target.value)}>
          <option value="" disabled>{t.select}</option>
          {t.timeline.map(item=><option key={item} value={item}>{item}</option>)}
        </select>
      </Field>
      <div className="hidden sm:block" aria-hidden="true"/>
      <Field label={t.fields.brief} wide>
        <textarea name="brief" className="form-field min-h-36 resize-y" required minLength={20} maxLength={3000} placeholder={t.placeholders.brief} value={lead.brief} onChange={e=>change("brief",e.target.value)}/>
      </Field>
    </div>
    {sent ? <p role="status" className="mt-5 rounded-lg border border-teal-300/30 bg-teal-300/10 p-4 text-sm leading-7 text-teal-100">
      {locale === "ar" ? "تم تسليم استفسارك إلى قناة استقبال الطلبات، وسيراجعه الفريق." : "Your enquiry was accepted by our lead intake channel and will be reviewed."}
      {requestId ? <span className="ms-2" dir="ltr">#{requestId}</span> : null}
    </p> : null}
    {error ? <div role="alert" className="mt-5 rounded-lg border border-red-300/40 bg-red-500/10 p-4 text-sm leading-7 text-white">
      {error}
      {fallbackHref ? <button type="button" onClick={() => window.location.assign(fallbackHref)} className="ms-2 font-bold underline underline-offset-4">{locale === "ar" ? "افتح وسيلة التواصل" : "Open messaging app"}</button> : null}
    </div> : null}
    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
      <button type="submit" value="whatsapp" disabled={checking || sending || sent} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-teal-200">
        <MessageCircle className="size-4" aria-hidden="true"/>{leadApiEnabled ? (locale === "ar" ? "إرسال الطلب · تواصل واتساب" : "Submit · WhatsApp follow-up") : t.whatsapp}<ArrowUpRight className="size-4" aria-hidden="true"/>
      </button>
      <button type="submit" value="email" disabled={checking || sending || sent} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">
        <Mail className="size-4" aria-hidden="true"/>{leadApiEnabled ? (locale === "ar" ? "إرسال الطلب · تواصل بريد" : "Submit · Email follow-up") : t.email}
      </button>
    </div>
    <p className="mt-5 text-xs leading-6 text-slate-400">{leadApiEnabled ? (locale === "ar" ? "لن تظهر رسالة نجاح إلا بعد قبول قناة الاستقبال للطلب. لا تُرسل بيانات اعتماد أو معلومات عملاء حساسة." : "Success appears only after the intake endpoint accepts the enquiry. Do not include credentials or sensitive client information.") : t.note}</p>
    <p className="mt-2 text-xs leading-6 text-slate-400">{t.privacy}</p>
  </form>;
}

function Field({label,children,wide=false}:{label:string;children:React.ReactNode;wide?:boolean}){
  return <label className={wide?"block sm:col-span-2":"block"}>
    <span className="mb-2 block text-sm font-bold text-slate-200">{label}</span>{children}
  </label>;
}
