import type { Locale } from "@/lib/types";

export type Offer = {
  id: string;
  price: string;
  title: Record<Locale, string>;
  ideal: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  exclusions: Record<Locale, string>;
  timeline: Record<Locale, string>;
};

export const quickOffers: Offer[] = [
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

