"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpLeft, Bot, CheckCircle2, Headset, MessageCircle, RotateCcw, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/types";
import { localizePath } from "@/lib/i18n";
import { trackEvent } from "@/lib/tracking";

type Scenario = { question: { ar: string; en: string }; answer: { ar: string; en: string }; handoff?: boolean };
const scenarios: Scenario[] = [
  {
    question: { ar: "مواعيد العمل إيه؟", en: "What are your opening hours?" },
    answer: { ar: "في المثال ده، ساعات العمل المسجلة في قاعدة المعرفة: السبت–الخميس، 10 صباحًا إلى 7 مساءً. عند التطبيق الفعلي هنربط الإجابة بمواعيد نشاطك المعتمدة.", en: "In this sample knowledge base, hours are Saturday–Thursday, 10 AM–7 PM. A production assistant uses your approved business hours." },
  },
  {
    question: { ar: "عايز أحجز موعد", en: "I'd like to book an appointment" },
    answer: { ar: "أقدر أوضح المواعيد المتاحة بناءً على التقويم المتصل بعد موافقتك. في الديمو لا يتم إنشاء حجز أو جمع بيانات شخصية.", en: "With your permission, a connected calendar can show availability. This demo doesn't book appointments or collect personal information." },
  },
  {
    question: { ar: "الخدمة بتبدأ من كام؟", en: "How much does the service cost?" },
    answer: { ar: "مفيش سعر معتمد في قاعدة المعرفة التجريبية. مش هخمن رقم؛ أحوّلك لمسؤول يراجع طلبك ويأكد السعر.", en: "No approved price is available in this sample knowledge base. I won't invent a price; I'll hand this question to a team member." },
    handoff: true,
  },
  {
    question: { ar: "عندي شكوى محتاجة موظف", en: "I have a complaint for a human" },
    answer: { ar: "مفهوم. الحالات الحساسة أو الشكاوى لازم تتحول لمسؤول. في النسخة الفعلية يتم إنشاء تذكرة في النظام المتفق عليه بعد أخذ الموافقة المطلوبة.", en: "Understood. Sensitive issues and complaints should go to a person. A real integration can create an authorized support ticket with appropriate consent." },
    handoff: true,
  },
];
type Message = { id: number; role: "visitor" | "assistant"; body: string; handoff?: boolean };
export function AiAgentDemo({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const [conversation, setConversation] = useState<Message[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const ask = (idx: number) => {
    if (selected.includes(idx)) return;
    const item = scenarios[idx];
    trackEvent("ai_demo_question", { locale, intent: item.handoff ? "handoff" : "knowledge" });
    setSelected(s => [...s, idx]);
    setConversation(c => [
      ...c,
      { id: c.length * 2 + 1, role: "visitor", body: item.question[locale] },
      { id: c.length * 2 + 2, role: "assistant", body: item.answer[locale], handoff: item.handoff },
    ]);
  };
  const reset = () => { trackEvent("ai_demo_reset", { locale }); setConversation([]); setSelected([]); };
  return <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-start">
    <section className="overflow-hidden rounded-3xl border border-[#d5e1ee] bg-white shadow-[0_28px_65px_#13294919]" aria-label={ar ? "تجربة محادثة مساعد تجريبية" : "Sample customer assistant conversation"}>
      <header className="flex items-center justify-between gap-4 bg-[#0b1d35] p-5 text-white">
        <div className="flex items-center gap-3"><div className="flex size-11 items-center justify-center rounded-xl bg-teal-300/20 text-teal-200"><Bot size={23}/></div><div>
          <h2 className="text-base font-bold">{ar ? "المساعد التجريبي" : "Sample business assistant"}</h2>
          <p className="text-xs text-slate-300">{ar ? "مثال توضيحي — بدون اتصال بأنظمة حقيقية" : "Demonstration only — no live systems connected"}</p>
        </div></div>
        <button type="button" onClick={reset} className="rounded-lg border border-white/20 p-2 hover:bg-white/10" aria-label={ar ? "إعادة المحادثة" : "Reset chat"}><RotateCcw size={18}/></button>
      </header>
      <div aria-live="polite" className="flex min-h-72 flex-col gap-4 bg-[#f5f8fd] p-5">
        {conversation.length === 0 ? <div className="rounded-2xl border border-[#dde8f3] bg-white p-5 text-sm leading-8 text-[#244369]">
          {ar ? "مرحبًا! اختر سؤالًا من الأمثلة أدناه وشوف إزاي إجابة المساعد تختلف حسب وجود معلومة معتمدة أو الحاجة لتدخل موظف." : "Welcome! Pick a sample question to see how an assistant can use approved information and escalate when a human is needed."}
        </div> : conversation.map(m => <div key={m.id} className={"max-w-[94%] rounded-2xl p-4 text-sm leading-7 " + (m.role === "visitor" ? "self-start bg-[#1967dc] text-white" : "self-end border border-[#d5e3f0] bg-white text-[#183b63]")}>
          <p>{m.body}</p>{m.handoff ? <p className="mt-2 inline-flex items-center gap-1.5 border-t border-slate-200 pt-2 text-xs font-bold text-[#177d76]"><Headset size={15}/>{ar ? "تحتاج متابعة بشرية" : "Human escalation suggested"}</p> : null}
        </div>)}
      </div>
      <div className="border-t border-[#dce6f2] bg-white p-5">
        <p className="mb-3 text-xs font-bold text-slate-500">{ar ? "اختر سؤالًا تجريبيًا" : "Select a sample question"}</p>
        <div className="flex flex-wrap gap-2">
          {scenarios.map((item,idx)=><button type="button" key={idx} onClick={()=>ask(idx)} disabled={selected.includes(idx)} className="rounded-xl border border-[#c9def3] bg-[#edf5ff] px-3 py-2 text-xs font-bold text-[#11569d] hover:bg-[#dbeeff] disabled:cursor-not-allowed disabled:opacity-50">{item.question[locale]}</button>)}
        </div>
      </div>
    </section>
    <aside className="space-y-5">
      <div className="rounded-3xl border border-[#dce7f4] bg-white p-6">
        <h2 className="text-xl font-black text-[#133253]">{ar ? "إيه اللي الديمو بيوضحه؟" : "What this demo illustrates"}</h2>
        <div className="mt-5 space-y-4 text-sm leading-7 text-[#405970]">
          {(ar ? [
            "إجابات من قاعدة معرفة ومحتوى معتمد، بدل تأليف تفاصيل غير موجودة.",
            "عدم اختراع أسعار أو تأكيدات حجز غير متاحة في الأنظمة.",
            "تحويل الأسئلة الحساسة أو الشكاوى للموظف المناسب.",
            "إمكانية ربط المساعد لاحقًا بمواعيد أو CRM بعد اتفاق واضح على النطاق."
          ] : [
            "Knowledge-grounded answers instead of invented business details.",
            "No fabricated prices or unverified booking confirmations.",
            "Human handoff for complaints or sensitive situations.",
            "Scoped connections to bookings or CRM after requirements review."
          ]).map(s=><p key={s} className="flex items-start gap-2"><CheckCircle2 size={18} className="mt-1 shrink-0 text-teal-600"/>{s}</p>)}
        </div>
      </div>
      <div className="rounded-3xl border border-[#c8d9ea] bg-[#eaf3ff] p-6">
        <p className="flex items-center gap-2 text-sm font-bold text-[#155c9c]"><ShieldCheck size={18}/>{ar ? "تجربة توضيحية بشفافية" : "Transparent demo"}</p>
        <p className="mt-3 text-sm leading-8 text-[#375e7b]">{ar ? "دي محاكاة تفاعلية بسيناريوهات مكتوبة مسبقًا، وليست نموذج AI مباشر أو دليل على تنفيذ عميل حقيقي. لا تحفظ رسائلك ولا تطلب بيانات شخصية." : "This interactive simulation uses predefined scenarios; it is not a live AI model or a claim of an existing client implementation. No personal data is collected."}</p>
      </div>
      <div className="flex flex-col gap-3">
        <Link href={localizePath(locale,"/contact")+"?service=ai-agent"} data-track-event="ai_demo_lead_click" data-track-source="ai_demo" data-track-locale={locale} className="brand-button justify-center">{ar ? "اطلب تجربة على بيانات شركتك" : "Scope a demo for your business"}<ArrowUpLeft size={17}/></Link>
        <Link href={localizePath(locale,"/services/ai-agent")} className="brand-button-outline justify-center">{ar ? "تفاصيل الخدمة والمخرجات" : "Explore delivery scope"}<MessageCircle size={17}/></Link>
      </div>
    </aside>
  </div>;
}
