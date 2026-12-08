"use client";
import { rememberLeadAttribution } from "@/lib/lead-attribution";

import { ArrowUpRight } from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { getDictionary } from "@/data/dictionary";
import { contactLeadSchema, ContactLeadInput } from "@/lib/validation";
import { createWhatsAppHref } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/tracking";
import { Locale } from "@/lib/types";
import { siteConfig } from "@/lib/site";

type ContactFormProps = {
  locale: Locale;
  initialService?: string;
  requireQualification?: boolean;
  campaignSector?: "home-care" | "travel" | "construction";
};

type FormState = "idle" | "sending" | "success" | "error" | "handoff";
type LeadState = {
  name: string;
  phone: string;
  email: string;
  businessType: string;
  requestedService: string;
  currentLink: string;
  budget: string;
  contentReady: string;
  startTime: string;
  description: string;
  preferredContact: string;
};

function createInitialLead(locale: Locale, initialService = ""): LeadState {
  return {
    name: "",
    phone: "",
    email: "",
    businessType: "",
    requestedService: initialService,
    currentLink: "",
    budget: "",
    contentReady: "",
    startTime: "",
    description: "",
    preferredContact: locale === "ar" ? "واتساب" : "WhatsApp",
  };
}

export function ContactForm({ locale, initialService = "", requireQualification = false, campaignSector }: ContactFormProps) {
  const dict = getDictionary(locale);
  const [lead, setLead] = useState<LeadState>(() => createInitialLead(locale, initialService));
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const requestIdRef = useRef("");
  const submittingRef = useRef(false);
  const previousPayloadRef = useRef("");
  const [requestId, setRequestId] = useState("");
  const [checking, setChecking] = useState(true);
  const [fax, setFax] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const message = useMemo(() => [buildLeadMessage(locale, lead), ...(campaignSector ? ["Campaign: "+campaignSector, "Company: "+company, "Decision role: "+role] : [])].join("\n"), [lead, locale, campaignSector, company, role]);
  const whatsappHref = createWhatsAppHref(message);
  const emailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(locale === "ar" ? "استفسار من موقع مافكس" : "Mavvix website inquiry")}&body=${encodeURIComponent(message)}`;
  const [leadApiEnabled, setLeadApiEnabled] = useState(false);
  // Read actual server configuration; do not rely on a stale public build flag.
  useEffect(() => {
    let active = true;
    fetch("/api/leads", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : { enabled: false })
      .then((result: { enabled?: boolean }) => { if (active) setLeadApiEnabled(result.enabled === true); })
      .catch(() => { if (active) setLeadApiEnabled(false); })
      .finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, []);
  const prefersWhatsApp = isWhatsAppPreference(lead.preferredContact);
  const prefersEmail = isEmailPreference(lead.preferredContact);
  // Once durable delivery is configured, all preferences use the same lead intake.
  // Without a verified endpoint we retain honest manual handoff messaging.
  const directHandoff = !leadApiEnabled;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checking || submittingRef.current || state === "sending" || state === "success") return;
    setError("");
    if (requireQualification && (!lead.businessType.trim() || !lead.budget || !lead.startTime || company.trim().length < 2 || !role || !campaignSector)) {
      setState("error");
      setError(locale === "ar" ? "حدد اسم الشركة ونشاطها ودورك والميزانية وموعد التنفيذ." : "Please specify your company, role, business, budget and timeline.");
      return;
    }

    const payload: ContactLeadInput = {
      ...lead,
      locale,
      attribution: rememberLeadAttribution(),
    };
    const parsed = contactLeadSchema.safeParse(payload);

    if (!parsed.success) {
      setState("error");
      setError(locale === "ar" ? "راجع البيانات المطلوبة، خصوصًا وصف المشروع ووسيلة التواصل." : (parsed.error.issues[0]?.message ?? "Please check the required fields."));
      return;
    }

    trackEvent("contact_form_submit", { locale, requestedService: lead.requestedService });

    if (directHandoff) {
      const channel = prefersEmail ? "email" : "whatsapp";
      trackEvent("contact_handoff_open", { locale, channel, source: "contact_form" });
      if (channel === "email") {
        // The visitor must still press Send in their email application.
        window.location.assign(emailHref);
      } else {
        // Phone preference results in a WhatsApp message requesting a callback.
        window.open(whatsappHref, "_blank", "noopener,noreferrer");
      }
      setState("handoff");
      return;
    }

    submittingRef.current = true;
    setState("sending");

    try {
      const submission = {...parsed.data, ...(campaignSector ? {growthContext:{kind:"campaign",sector:campaignSector,company,role}} : {})};
      const serialized = JSON.stringify(submission);
      if (!requestIdRef.current || previousPayloadRef.current !== serialized) { requestIdRef.current = crypto.randomUUID(); previousPayloadRef.current = serialized; }
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": requestIdRef.current },
        body: JSON.stringify({ ...submission, fax }),
        signal: AbortSignal.timeout(15000),
      });

      if (!response.ok) {
        throw new Error("Lead submission failed");
      }

      const receipt: { ok?: boolean; requestId?: string } = await response.json();
      if (!receipt.ok || !receipt.requestId) throw new Error("Missing storage receipt");
      setRequestId(receipt.requestId);
      trackEvent("lead_submit_success", { locale, requestedService: lead.requestedService });
      // Recommended GA4 lead event only after durable server receipt (not handoff/click).
      trackEvent("generate_lead", { locale, requestedService: lead.requestedService });
      setState("success");
      // Keep the submitted details available for an optional WhatsApp follow-up.
      // Resetting here would turn the WhatsApp link into an empty draft.
    } catch {
      trackEvent("lead_submit_error", { locale, requestedService: lead.requestedService });
      setState("error");
      setError(dict.common.submissionError);
    } finally {
      submittingRef.current = false;
    }
  }

  return (
    <form onSubmit={handleSubmit} data-clarity-mask="true" className="brand-card min-w-0 p-4 sm:p-8">
      <h2 className="text-2xl font-black">{dict.contact.formTitle}</h2>
      {requireQualification ? <p className="mt-2 text-sm leading-7 text-[var(--ui-muted)]">{locale==="ar"?"عرّفنا على مشروعك علشان نقدر نقترح نطاق وتكلفة مناسبين. إرسال الطلب لا يعني التزامك بالدفع.":"Tell us about your project so we can propose a suitable scope and price. Submitting does not commit you to payment."}</p>:null}
      <div hidden aria-hidden="true"><label>Fax<input name="fax" value={fax} onChange={e => setFax(e.target.value)} tabIndex={-1} autoComplete="off" /></label></div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field label={dict.contact.name}><input className="form-field" name="name" autoComplete="name" required minLength={2} maxLength={100} value={lead.name} onChange={e => updateLead(setLead, "name", e.target.value)} /></Field>
        <Field label={dict.contact.phone}><input className="form-field" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required minLength={6} maxLength={32} value={lead.phone} onChange={e => updateLead(setLead, "phone", e.target.value)} /></Field>
        <Field label={dict.contact.requestedService}><Select name="requestedService" label={dict.contact.requestedService} value={lead.requestedService} options={dict.contact.options.service} onChange={value => updateLead(setLead, "requestedService", value)} /></Field>
        <Field label={dict.contact.email}><input className="form-field" name="email" type="email" autoComplete="email" dir="ltr" maxLength={150} required={prefersEmail} value={lead.email} onChange={e => updateLead(setLead, "email", e.target.value)} /></Field>
        <div className="md:col-span-2"><Field label={dict.contact.description}><textarea className="form-field min-h-32 resize-y" required minLength={10} maxLength={requireQualification ? 2700 : 3000} value={lead.description} onChange={e => updateLead(setLead, "description", e.target.value)} /></Field></div>
      </div>
      {(() => {
        const qualificationFields = (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {requireQualification ? <><Field label={locale === "ar" ? "اسم الشركة" : "Company name"}><input className="form-field" autoComplete="organization" required minLength={2} maxLength={120} value={company} onChange={e=>setCompany(e.target.value)} /></Field><Field label={locale === "ar" ? "دورك في اتخاذ القرار" : "Decision-making role"}><select className="form-field" name="role" aria-label={locale === "ar" ? "دورك في اتخاذ القرار" : "Decision-making role"} required value={role} onChange={e=>setRole(e.target.value)}><option value="">{locale==="ar"?"اختر":"Choose"}</option><option value="owner">{locale==="ar"?"صاحب الشركة":"Owner"}</option><option value="decision-maker">{locale==="ar"?"مسؤول عن القرار":"Decision-maker"}</option><option value="researcher">{locale==="ar"?"أجمع معلومات":"Researching options"}</option></select></Field></> : null}
          <Field label={dict.contact.businessType}><input className="form-field" name="businessType" aria-label={dict.contact.businessType} required={requireQualification} maxLength={140} value={lead.businessType} onChange={e => updateLead(setLead, "businessType", e.target.value)} /></Field>
          <Field label={dict.contact.budget}><Select required={requireQualification} name="budget" label={dict.contact.budget} value={lead.budget} options={dict.contact.options.budget} onChange={value => updateLead(setLead, "budget", value)} /></Field>
          <Field label={dict.contact.currentLink}><input className="form-field" maxLength={300} value={lead.currentLink} onChange={e => updateLead(setLead, "currentLink", e.target.value)} /></Field>
          <Field label={dict.contact.contentReady}><Select required={false} name="contentReady" label={dict.contact.contentReady} value={lead.contentReady} options={dict.contact.options.content} onChange={value => updateLead(setLead, "contentReady", value)} /></Field>
          <Field label={dict.contact.startTime}><Select required={requireQualification} name="startTime" label={dict.contact.startTime} value={lead.startTime} options={dict.contact.options.start} onChange={value => updateLead(setLead, "startTime", value)} /></Field>
          <Field label={dict.contact.preferredContact}><Select required={false} name="preferredContact" label={dict.contact.preferredContact} value={lead.preferredContact} options={dict.contact.options.contact} onChange={value => updateLead(setLead, "preferredContact", value)} /></Field>
        </div>
        );
        return requireQualification ? (
          <fieldset data-required-qualification className="mt-5 min-w-0 rounded-xl border border-[var(--card-border)] p-4">
            <legend className="px-2 font-bold">{locale === "ar" ? "بيانات تأهيل المشروع (مطلوبة)" : "Project qualification (required)"}</legend>
            {qualificationFields}
          </fieldset>
        ) : (
          <details className="mt-5 rounded-xl border border-[var(--card-border)] p-4">
            <summary className="cursor-pointer font-bold">{locale === "ar" ? "تفاصيل إضافية (اختياري)" : "Additional details (optional)"}</summary>
            {qualificationFields}
          </details>
        );
      })()}
      <p className="mt-4 text-xs leading-6 text-[var(--ui-muted)]">{locale === "ar" ? "نستخدم بياناتك للرد على طلبك ومتابعته. لا تكتب كلمات مرور أو بيانات حساسة." : "We use your details to respond to and follow up on your enquiry. Do not include passwords or sensitive information."}</p>

      {error ? (
        <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm leading-7 text-[var(--foreground)]" role="alert">
          <p>{error}</p>
          <p className="mt-2 text-[var(--ui-muted)]">{locale === "ar" ? "لم نؤكد استلام الطلب. يمكنك إرسال نفس التفاصيل بنفسك بدل فقدها:" : "We could not confirm that your request was received. Send the same details yourself instead:"}</p>
          <div className="mt-2 flex flex-wrap gap-4">
            <button type="button" onClick={() => window.open(whatsappHref, "_blank", "noopener,noreferrer")} className="font-bold text-[var(--ui-link)] underline underline-offset-4 hover:opacity-80">
              {locale === "ar" ? "أرسل التفاصيل مباشرة عبر واتساب" : "Send details via WhatsApp"}
            </button>
            <button type="button" onClick={() => window.location.assign(emailHref)} className="font-bold text-[var(--ui-link)] underline underline-offset-4 hover:opacity-80">
              {locale === "ar" ? "أرسل التفاصيل بالبريد" : "Send details by email"}
            </button>
          </div>
        </div>
      ) : null}
      {state === "success" ? (
        <div role="status" className="mt-4 rounded-lg border border-teal-500/20 bg-teal-300/10 p-3 text-sm leading-7 text-[var(--foreground)]">
          <p>{dict.contact.success}</p>
          {requestId ? <p className="mt-2 break-all" dir="ltr">{requestId}</p> : null}
          {prefersWhatsApp ? (
            <button type="button" onClick={() => window.open(whatsappHref, "_blank", "noopener,noreferrer")} className="mt-2 inline-block font-bold underline underline-offset-4">
              {locale === "ar" ? "افتح واتساب لمتابعة طلبك (اختياري)" : "Continue on WhatsApp (optional)"}
            </button>
          ) : null}
        </div>
      ) : null}
      {state === "handoff" ? (
        <div role="status" className="mt-4 rounded-lg border border-teal-500/20 bg-teal-300/10 p-3 text-sm leading-7 text-[var(--foreground)]">
          {locale === "ar"
            ? "جهّزنا تفاصيل طلبك في وسيلة التواصل المختارة. اضغط إرسال في واتساب أو تطبيق البريد؛ لم يتم تسجيل الطلب تلقائيًا في الموقع."
            : "Your inquiry is prepared in your messaging app. Press Send in WhatsApp or email; the website has not stored this request automatically."}
        <div className="mt-3 flex flex-wrap gap-4">
            <button type="button" onClick={() => window.open(whatsappHref, "_blank", "noopener,noreferrer")} className="font-bold text-[var(--ui-link)] underline underline-offset-4">
              {locale === "ar" ? "افتح واتساب وأرسل الطلب" : "Open WhatsApp and send"}
            </button>
            <button type="button" onClick={() => window.location.assign(emailHref)} className="font-bold text-[var(--ui-link)] underline underline-offset-4">
              {locale === "ar" ? "إرسال الطلب بالبريد" : "Send through email"}
            </button>
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={checking || state === "sending" || state === "success"}
          className="brand-button disabled:cursor-not-allowed disabled:opacity-60"
        >
          {checking ? (locale === "ar" ? "جارٍ التجهيز…" : "Preparing…") : state === "sending"
            ? dict.contact.sending
            : !directHandoff
              ? dict.contact.submit
              : prefersEmail
                ? locale === "ar" ? "افتح البريد لإرسال الطلب" : "Open email to send"
                : locale === "ar" ? "افتح واتساب لإرسال الطلب" : "Open WhatsApp to send"}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </button>
        <button
          type="button"
          className="brand-button-outline"
          onClick={() => { trackEvent("whatsapp_click", { locale, source: "contact_form_fallback", intent: "contact" }); window.open(whatsappHref, "_blank", "noopener,noreferrer"); }}
        >
          {dict.common.talkWhatsapp}
        </button>
      </div>
      {directHandoff ? (
        <p className="mt-3 text-xs leading-6 text-[var(--ui-muted)]">
          {locale === "ar"
            ? "الطلب لن يصل للشركة إلا بعد الضغط على إرسال في التطبيق الذي سيُفتح. لو اخترت الهاتف، ستُفتح رسالة واتساب تطلب من الفريق الاتصال بك."
            : "Your request reaches us only after you press Send in the opened app. If you selected Phone, the WhatsApp draft asks our team to call you."}
        </p>
      ) : null}
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-[var(--foreground)]">{label}</span>
      {children}
    </label>
  );
}

function Select({
  value,
  options,
  onChange,
  required = true,
  name,
  label,
}: {
  name: string;
  label: string;
  value: string;
  options: string[];
  required?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <select className="form-field" name={name} aria-label={label} required={required} value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">
        -
      </option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function updateLead(
  setLead: React.Dispatch<React.SetStateAction<LeadState>>,
  field: keyof LeadState,
  value: string,
) {
  setLead((current) => ({ ...current, [field]: value }));
}

function isEmailPreference(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  return normalized === "email" || normalized === "بريد إلكتروني";
}

function isWhatsAppPreference(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  return normalized === "whatsapp" || normalized === "واتساب";
}

function buildLeadMessage(locale: Locale, lead: LeadState): string {
  const labels =
    locale === "ar"
      ? {
          title: "مرحبًا مافكس، أريد متابعة تفاصيل مشروع:",
          name: "الاسم",
          phone: "الهاتف",
          email: "الإيميل",
          businessType: "نوع النشاط",
          service: "الخدمة",
          currentLink: "الرابط الحالي",
          budget: "الميزانية",
          content: "المحتوى/الصور",
          start: "موعد البدء",
          contact: "طريقة التواصل",
          description: "وصف المشروع",
        }
      : {
          title: "Hello Mavvix, I want to discuss this project:",
          name: "Name",
          phone: "Phone",
          email: "Email",
          businessType: "Business type",
          service: "Service",
          currentLink: "Current link",
          budget: "Budget",
          content: "Content/photos",
          start: "Start time",
          contact: "Preferred contact",
          description: "Project description",
        };

  return [
    labels.title,
    `${labels.name}: ${lead.name || "-"}`,
    `${labels.phone}: ${lead.phone || "-"}`,
    `${labels.email}: ${lead.email || "-"}`,
    `${labels.businessType}: ${lead.businessType || "-"}`,
    `${labels.service}: ${lead.requestedService || "-"}`,
    `${labels.currentLink}: ${lead.currentLink || "-"}`,
    `${labels.budget}: ${lead.budget || "-"}`,
    `${labels.content}: ${lead.contentReady || "-"}`,
    `${labels.start}: ${lead.startTime || "-"}`,
    `${labels.contact}: ${lead.preferredContact || "-"}`,
    `${labels.description}: ${lead.description || "-"}`,
  ].join("\n");
}
