import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageCircle, ShieldCheck, Timer } from "lucide-react";
import { getBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { localizePath } from "@/lib/i18n";
import { LocaleParams, resolveLocale } from "@/lib/route";
import { Locale } from "@/lib/types";
import { createWhatsAppHref } from "@/lib/whatsapp";

type Offer = {
  id: string;
  price: string;
  title: Record<Locale, string>;
  ideal: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  exclusions: Record<Locale, string>;
  timeline: Record<Locale, string>;
};

const offers: Offer[] = [
  {
    id: "landing-starter",
    price: "3,900",
    title: { ar: "صفحة هبوط Starter", en: "Starter landing page" },
    ideal: { ar: "بداية اقتصادية لعرض خدمة أو منتج واحد بصفحة مرتبة وقابلة للعرض على الموبايل.", en: "An affordable, focused page for a single service or product." },
    deliverables: {
      ar: ["قالب احترافي قابل للتخصيص حتى 5 أقسام", "توافق كامل مع الموبايل", "زر واتساب ووسائل التواصل", "عنوان ووصف SEO أساسيان وجولتا تعديل"],
      en: ["Customizable professional template, up to five sections", "Mobile-responsive layout", "WhatsApp and contact CTA", "Basic SEO title/description and two revision rounds"],
    },
    exclusions: { ar: "لا يشمل كتابة محتوى من الصفر أو CRM أو نموذج حفظ بيانات متقدم أو دومين أو استضافة أو خدمات خارجية.", en: "Excludes from-scratch copywriting, CRM, advanced lead storage, domain, hosting and third-party fees." },
    timeline: { ar: "2–4 أيام عمل بعد استلام النصوص والصور واعتماد النطاق", en: "2–4 business days after content and scope approval" },
  },
  {
    id: "landing-business",
    price: "5,900",
    title: { ar: "صفحة هبوط Business", en: "Business landing page" },
    ideal: { ar: "لو بتعلن وعايز صفحة تقنع العميل وتستقبل بيانات الاستفسارات.", en: "For campaigns that need better messaging and a reliable lead form." },
    deliverables: {
      ar: ["حتى 7 أقسام وتصميم مخصص ضمن نظام بصري جاهز", "تنظيم وصياغة محتوى بيعي من المعلومات المقدمة", "نموذج استقبال مربوط ببريد أو CRM موجود", "واتساب وربط قياس أساسي عند توافر حسابات العميل"],
      en: ["Up to seven sections with tailored layout", "Offer copy edited from supplied business facts", "Form connected to existing email or CRM", "WhatsApp CTA and basic measurement when client accounts are available"],
    },
    exclusions: { ar: "لا يشمل تكوين CRM جديد أو أتمتة واتساب الرسمية أو كتابة محتوى بحثي كبير أو رسوم الأدوات الخارجية.", en: "Excludes building a new CRM, official WhatsApp messaging automation, extensive research copy or third-party fees." },
    timeline: { ar: "3–5 أيام عمل بعد اعتماد البيانات والتكاملات", en: "3–5 business days after inputs and integrations approval" },
  },
  {
    id: "landing-pro",
    price: "8,900",
    title: { ar: "صفحة هبوط Conversion Pro", en: "Conversion Pro landing page" },
    ideal: { ar: "لشركة تحتاج تجربة تحويل مخصصة مع أحداث قياس وربط متابعة مبسط.", en: "For businesses needing a tailored conversion path, events and follow-up integration." },
    deliverables: {
      ar: ["تصميم صفحة مخصص بحسب العرض والهوية", "كتابة محتوى بيعي من بيانات موثقة", "نموذج Leads مع أحداث قياس أساسية", "ربط وجهة CRM واحدة موجودة واختبار رحلة الإرسال"],
      en: ["Tailored design built around the offer", "Conversion copy from verified client facts", "Lead form with agreed basic events", "One existing CRM destination and end-to-end form verification"],
    },
    exclusions: { ar: "لا يشمل CRM كامل أو اشتراكات الأدوات أو حملات الإعلانات أو ضمان معدل تحويل أو إنتاج فيديوهات.", en: "Excludes a full CRM, third-party fees, ad campaigns, conversion guarantees and video production." },
    timeline: { ar: "4–7 أيام عمل بعد اكتمال المتطلبات والموافقات", en: "4–7 business days after scope and approvals" },
  },
  {
    id: "lead-intake",
    price: "7,900",
    title: { ar: "تنظيم الطلبات والمتابعة", en: "Lead intake and follow-up setup" },
    ideal: { ar: "للفرق اللي الطلبات عندها بتدخل من إعلانات أو نماذج ومحتاجة مكان واحد للمتابعة.", en: "For teams collecting inquiries via ads or forms and needing a single follow-up view." },
    deliverables: {
      ar: ["نموذج استقبال وربط بمسار حفظ البيانات", "تصنيف حالات العملاء المحتملين", "تنبيه المسؤول ومتابعة الحالة", "تجربة قبول وتوثيق خطوات التسليم"],
      en: ["Form intake with a reliable lead destination", "Lead status and qualification workflow", "Staff notifications and follow-up stages", "Acceptance walkthrough and handover notes"],
    },
    exclusions: { ar: "لا يشمل رسائل واتساب آلية مدفوعة، أو CRM مخصصًا كبيرًا، أو ذكاءً اصطناعيًا، أو تكاليف الخدمات الخارجية.", en: "Excludes paid WhatsApp messaging, large custom CRM systems, AI, and third-party costs." },
    timeline: { ar: "بعد فحص أدواتك الحالية وتأكيد التكاملات", en: "Confirmed after reviewing your tools and integrations" },
  },
  {
    id: "backend-pilot",
    price: "5,000",
    title: { ar: "مهمة Laravel / API للوكالات", en: "Laravel / API paid pilot" },
    ideal: { ar: "لوكالة أو فريق محتاج يقفل مهمة Backend محددة بدل تعيين جديد.", en: "For agencies needing one scoped backend ticket delivered without a new hire." },
    deliverables: {
      ar: ["مراجعة Ticket ومعايير القبول", "تنفيذ أو إصلاح واحد متفق عليه", "اختبارات مناسبة للتغيير", "Pull Request وتسليم واضح"],
      en: ["One ticket with acceptance criteria", "One scoped backend implementation or fix", "Tests relevant to the change", "Reviewable pull request and handover"],
    },
    exclusions: { ar: "لا يشمل إعادة بناء نظام كامل، أو تكاملات مفتوحة النطاق، أو دعمًا مستمرًا خارج الاتفاق.", en: "Excludes full rebuilds, unbounded integrations, and ongoing support beyond the scope." },
    timeline: { ar: "حسب المهمة بعد المراجعة", en: "Based on reviewed ticket complexity" },
  },
];

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, {
    path: "/offers",
    title: {
      ar: "باقات تنفيذ سريعة للمواقع والأتمتة وLaravel | مافكس",
      en: "Quick-Start Landing Pages, Lead Workflows & Laravel | Mavvix",
    },
    description: {
      ar: "ابدأ مع مافكس بصفحة هبوط أو مسار جمع العملاء أو تجربة Laravel مدفوعة. تعرف على السعر المبدئي والمخرجات والاستثناءات قبل الاتفاق.",
      en: "Explore scoped landing page, lead-intake and Laravel delivery offers, with starting prices, deliverables and exclusions before you commit.",
    },
    keywords: ["صفحات هبوط في مصر", "تصميم Landing Page", "تنظيم العملاء المحتملين", "Laravel agency partner", "lead capture", "business automation"],
  });
}

export default async function QuickOffersPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const ar = locale === "ar";
  return (
    <>
      <JsonLd id={`offers-breadcrumb-${locale}`} data={getBreadcrumbSchema(locale, [
        { name: ar ? "الرئيسية" : "Home", path: "/" },
        { name: ar ? "عروض التنفيذ" : "Quick-start offers", path: "/offers" },
      ])} />
      <header className="border-b border-white/10 bg-[#081522] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-teal-300">{ar ? "عروض واضحة بدون نطاق مفتوح" : "Clear deliverables, no open-ended scope"}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl">{ar ? "ابدأ بخدمة محددة تساعدك تستقبل العملاء وتتابعهم" : "Start with a focused solution for capturing and following up on leads"}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">{ar ? "مش لازم تبدأ بنظام كبير. اختار خدمة صغيرة بمخرجات واضحة وسعر بداية معروف. نثبت النطاق والسعر النهائي بعد مراجعة احتياجك." : "You do not need a full system on day one. Choose a scoped deliverable with a transparent starting price; final terms follow a short discovery."}</p>
          <div className="mt-7 flex flex-wrap gap-4 text-sm text-slate-300"><span className="flex items-center gap-2"><ShieldCheck size={18} className="text-teal-300" />{ar ? "لا نعد بمبيعات أو ترتيب بحث مضمون" : "No guaranteed sales or search rankings"}</span><span className="flex items-center gap-2"><Timer size={18} className="text-teal-300" />{ar ? "مواعيد تبدأ بعد اعتماد المواد والنطاق" : "Timelines start after scope and materials approval"}</span></div>
        </div>
      </header>
      <section className="bg-surface-primary py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {offers.map(offer => (
            <article key={offer.id} id={offer.id} className="flex flex-col rounded-2xl border border-white/15 bg-white/[0.045] p-6 sm:p-8">
              <p className="text-sm font-bold text-teal-300">{ar ? "يبدأ من" : "Starting from"}</p>
              <p className="mt-1 text-3xl font-black text-white">{offer.price} <span className="text-base font-semibold">{ar ? "جنيه" : "EGP"}</span></p>
              <h2 className="mt-5 text-2xl font-black text-white">{offer.title[locale]}</h2>
              <p className="mt-3 min-h-20 text-sm leading-7 text-slate-300">{offer.ideal[locale]}</p>
              <ul className="mt-4 space-y-3">
                {offer.deliverables[locale].map(item => (
                  <li key={item} className="flex gap-2 text-sm leading-7 text-slate-200"><CheckCircle2 size={18} className="mt-1 shrink-0 text-teal-300" />{item}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm font-bold text-white">{ar ? "المدة:" : "Timeline:"} <span className="font-normal text-slate-300">{offer.timeline[locale]}</span></p>
              <p className="mt-3 text-xs leading-6 text-slate-400">{ar ? "خارج النطاق: " : "Not included: "}{offer.exclusions[locale]}</p>
              <div className="mt-auto pt-7">
                <a href={createWhatsAppHref(ar ? `مرحبًا مافكس، مهتم بعرض ${offer.title.ar} (يبدأ من ${offer.price} جنيه)، ممكن نحدد النطاق؟` : `Hi Mavvix, I am interested in ${offer.title.en} (from EGP ${offer.price}). Can we discuss scope?`)} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-black text-slate-950 hover:bg-teal-200">
                  <MessageCircle size={18} />{ar ? "اسأل عن عرضك" : "Ask about this offer"}<ArrowUpRight size={16}/>
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-white/10 bg-[#0b1b2c] p-6 text-slate-300">
            <h2 className="text-xl font-black text-white">{ar ? "محتاج موقع كامل أو متجر أو AI Agent؟" : "Need a full website, store or AI agent?"}</h2>
            <p className="mt-3 text-sm leading-7">{ar ? "الخدمات الأكبر متاحة بتسعير حسب النطاق والتكاملات. عروض الصفحة دي نقطة بداية، مش حدود خدمات مافكس." : "Larger engagements are scoped and priced separately. These offers are a starting point, not our full range."}</p>
            <Link href={localizePath(locale, "/contact")} className="mt-4 inline-flex items-center gap-2 font-bold text-teal-200 hover:text-white">{ar ? "احكي لنا احتياجك" : "Tell us what you need"} <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </section>
    </>
  );
}
