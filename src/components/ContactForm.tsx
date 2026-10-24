"use client";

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

export function ContactForm({ locale, initialService = "" }: ContactFormProps) {
  const dict = getDictionary(locale);
  const [lead, setLead] = useState<LeadState>(() => createInitialLead(locale, initialService));
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const requestIdRef = useRef("");
  const message = useMemo(() => buildLeadMessage(locale, lead), [lead, locale]);
  const whatsappHref = createWhatsAppHref(message);
  const emailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(locale === "ar" ? "استفسار من موقع مافكس" : "Mavvix website inquiry")}&body=${encodeURIComponent(message)}`;
  const [leadApiEnabled, setLeadApiEnabled] = useState(false);
  // Read actual server configuration; do not rely on a stale public build flag.
  useEffect(() => {
    let active = true;
    fetch("/api/leads", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : { enabled: false })
      .then((result: { enabled?: boolean }) => { if (active) setLeadApiEnabled(result.enabled === true); })
      .catch(() => { if (active) setLeadApiEnabled(false); });
    return () => { active = false; };
  }, []);
  const prefersWhatsApp = isWhatsAppPreference(lead.preferredContact);
  const prefersEmail = isEmailPreference(lead.preferredContact);
  // Once durable delivery is configured, all preferences use the same lead intake.
  // Without a verified endpoint we retain honest manual handoff messaging.
  const directHandoff = !leadApiEnabled;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending" || state === "success") return;
    setError("");

    const query = new URLSearchParams(window.location.search);
    const payload: ContactLeadInput = {
      ...lead,
      locale,
      attribution: {
        landingPage: (window.location.pathname + window.location.search).slice(0, 200),
        referrer: document.referrer.slice(0, 500),
        utmSource: query.get("utm_source")?.slice(0, 120) ?? undefined,
        utmMedium: query.get("utm_medium")?.slice(0, 120) ?? undefined,
        utmCampaign: query.get("utm_campaign")?.slice(0, 120) ?? undefined,
        utmContent: query.get("utm_content")?.slice(0, 120) ?? undefined,
        utmTerm: query.get("utm_term")?.slice(0, 120) ?? undefined,
      },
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

    setState("sending");

    try {
      if (!requestIdRef.current) requestIdRef.current = crypto.randomUUID();
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": requestIdRef.current },
        body: JSON.stringify(parsed.data),
      });

      if (!response.ok) {
        throw new Error("Lead submission failed");
      }

      trackEvent("lead_submit_success", { locale, requestedService: lead.requestedService });
      setState("success");
      // Keep the submitted details available for an optional WhatsApp follow-up.
      // Resetting here would turn the WhatsApp link into an empty draft.
    } catch {
      trackEvent("lead_submit_error", { locale, requestedService: lead.requestedService });
      setState("error");
      setError(dict.common.submissionError);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="brand-card p-6 sm:p-8">
      <h2 className="text-2xl font-black">{dict.contact.formTitle}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field label={dict.contact.name}>
          <input className="form-field" name="name" autoComplete="name" required value={lead.name} onChange={(event) => updateLead(setLead, "name", event.target.value)} />
        </Field>
        <Field label={dict.contact.phone}>
          <input className="form-field" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required value={lead.phone} onChange={(event) => updateLead(setLead, "phone", event.target.value)} />
        </Field>
        <Field label={dict.contact.email}>
          <input className="form-field" name="email" type="email" autoComplete="email" dir="ltr" value={lead.email} onChange={(event) => updateLead(setLead, "email", event.target.value)} />
        </Field>
        <Field label={dict.contact.businessType}>
          <input className="form-field" required value={lead.businessType} onChange={(event) => updateLead(setLead, "businessType", event.target.value)} />
        </Field>
        <Field label={dict.contact.requestedService}>
          <Select value={lead.requestedService} options={dict.contact.options.service} onChange={(value) => updateLead(setLead, "requestedService", value)} />
        </Field>
        <Field label={dict.contact.budget}>
          <Select value={lead.budget} options={dict.contact.options.budget} onChange={(value) => updateLead(setLead, "budget", value)} />
        </Field>
        <Field label={dict.contact.currentLink}>
          <input className="form-field" value={lead.currentLink} onChange={(event) => updateLead(setLead, "currentLink", event.target.value)} />
        </Field>
        <Field label={dict.contact.contentReady}>
          <Select value={lead.contentReady} options={dict.contact.options.content} onChange={(value) => updateLead(setLead, "contentReady", value)} />
        </Field>
        <Field label={dict.contact.startTime}>
          <Select value={lead.startTime} options={dict.contact.options.start} onChange={(value) => updateLead(setLead, "startTime", value)} />
        </Field>
        <Field label={dict.contact.preferredContact}>
          <Select value={lead.preferredContact} options={dict.contact.options.contact} onChange={(value) => updateLead(setLead, "preferredContact", value)} />
        </Field>
        <div className="md:col-span-2">
          <Field label={dict.contact.description}>
            <textarea
              className="form-field min-h-32 resize-y"
              required
              value={lead.description}
              onChange={(event) => updateLead(setLead, "description", event.target.value)}
            />
          </Field>
        </div>
      </div>

      {error ? (
        <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm leading-7 text-[var(--foreground)]" role="alert">
          <p>{error}</p>
          <p className="mt-2 text-[var(--ui-muted)]">{locale === "ar" ? "لم نؤكد استلام الطلب. يمكنك إرسال نفس التفاصيل بنفسك بدل فقدها:" : "We could not confirm that your request was received. Send the same details yourself instead:"}</p>
          <div className="mt-2 flex flex-wrap gap-4">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--ui-link)] underline underline-offset-4 hover:opacity-80">
              {locale === "ar" ? "أرسل التفاصيل مباشرة عبر واتساب" : "Send details via WhatsApp"}
            </a>
            <a href={emailHref} className="font-bold text-[var(--ui-link)] underline underline-offset-4 hover:opacity-80">
              {locale === "ar" ? "أرسل التفاصيل بالبريد" : "Send details by email"}
            </a>
          </div>
        </div>
      ) : null}
      {state === "success" ? (
        <div role="status" className="mt-4 rounded-lg border border-teal-500/20 bg-teal-300/10 p-3 text-sm leading-7 text-[var(--foreground)]">
          <p>{dict.contact.success}</p>
          {prefersWhatsApp ? (
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-bold underline underline-offset-4">
              {locale === "ar" ? "افتح واتساب لمتابعة طلبك (اختياري)" : "Continue on WhatsApp (optional)"}
            </a>
          ) : null}
        </div>
      ) : null}
      {state === "handoff" ? (
        <div role="status" className="mt-4 rounded-lg border border-teal-500/20 bg-teal-300/10 p-3 text-sm leading-7 text-[var(--foreground)]">
          {locale === "ar"
            ? "جهّزنا تفاصيل طلبك في وسيلة التواصل المختارة. اضغط إرسال في واتساب أو تطبيق البريد؛ لم يتم تسجيل الطلب تلقائيًا في الموقع."
            : "Your inquiry is prepared in your messaging app. Press Send in WhatsApp or email; the website has not stored this request automatically."}
        <div className="mt-3 flex flex-wrap gap-4">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--ui-link)] underline underline-offset-4">
              {locale === "ar" ? "افتح واتساب وأرسل الطلب" : "Open WhatsApp and send"}
            </a>
            <a href={emailHref} className="font-bold text-[var(--ui-link)] underline underline-offset-4">
              {locale === "ar" ? "إرسال الطلب بالبريد" : "Send through email"}
            </a>
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={state === "sending" || state === "success"}
          className="brand-button disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "sending"
            ? dict.contact.sending
            : !directHandoff
              ? dict.contact.submit
              : prefersEmail
                ? locale === "ar" ? "افتح البريد لإرسال الطلب" : "Open email to send"
                : locale === "ar" ? "افتح واتساب لإرسال الطلب" : "Open WhatsApp to send"}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="brand-button-outline"
          onClick={() => trackEvent("whatsapp_click", { locale, source: "contact_form_fallback", intent: "contact" })}
        >
          {dict.common.talkWhatsapp}
        </a>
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
}: {
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <select className="form-field" required value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="" disabled>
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
