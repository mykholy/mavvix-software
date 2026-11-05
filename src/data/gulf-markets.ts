import type { Localized } from "@/lib/types";

/**
 * Editorially reviewed regional pages. Do not generate city/keyword permutations:
 * new entries must have distinct, useful buying guidance and a verified service fit.
 */
export type GulfMarket = {
  slug: string;
  countryCode: "SA" | "AE";
  countryName: Localized;
  title: Localized;
  description: Localized;
  eyebrow: Localized;
  headline: Localized;
  introduction: Localized;
  workingModel: Localized;
  buyingQuestions: Localized<string[]>;
  priorities: Array<{ title: Localized; explanation: Localized }>;
  delivery: Localized<string[]>;
  questions: Array<{ question: Localized; answer: Localized }>;
};

export const gulfMarkets: GulfMarket[] = [
  {
    slug: "saudi-arabia",
    countryCode: "SA",
    countryName: { ar: "السعودية", en: "Saudi Arabia" },
    title: { ar: "تطوير أنظمة Laravel وأتمتة الأعمال للشركات السعودية | مافكس", en: "Laravel Systems & Business Automation for Saudi Teams | Mavvix" },
    description: { ar: "تطوير عن بُعد للشركات السعودية: أنظمة Laravel، تكامل المتاجر وCRM، ومتابعة طلبات واتساب. نطاق واضح واختبار للتكاملات قبل الإطلاق.", en: "Remote Laravel, e-commerce integration, CRM and WhatsApp workflow delivery for Saudi businesses, with scoped pilots and tested handovers." },
    eyebrow: { ar: "حلول برمجية للشركات السعودية · تنفيذ عن بُعد", en: "Saudi businesses · Remote software delivery" },
    headline: { ar: "نظام يربط طلبات عملائك وفريقك بدل ما تضيع بينهم المعلومات", en: "Connect customer requests to the team that needs to act" },
    introduction: {
      ar: "لو عندك متجر أو شركة خدمات في السعودية، غالبًا التحدي مش وجود أدوات قليلة؛ المشكلة إن طلب العميل بيتنقل بين واتساب، المتجر، المحاسب والموظف بدون حالة واضحة. مافكس تساعدك تحدد مصدر البيانات الأساسي، وتصمم تكامل API أو لوحة متابعة مبنية على Laravel عند الحاجة، بدل استبدال أدوات شغالة بالفعل.",
      en: "For Saudi e-commerce and service teams, the bottleneck is often an order or inquiry moving between a storefront, WhatsApp, accounting and staff without an accountable status. Mavvix can scope a Laravel workflow, CRM handoff or API integration before proposing any full-system replacement."
    },
    workingModel: { ar: "التنفيذ من مصر عن بُعد. نحدد ساعات التداخل والتسليم والموافقات كتابيًا. أي ربط مع منصة محلية أو نظام فواتير يحتاج فحص صلاحيات وواجهات API ومتطلبات التشغيل أولًا؛ لا نفترض تكاملًا أو امتثالًا جاهزًا.", en: "Delivery is remote from Egypt. We agree on overlap hours, responsibilities and acceptance criteria. Local platform or invoicing integrations depend on available APIs, permissions and a separate requirements review; compliance is not assumed." },
    buyingQuestions: {
      ar: ["هل الاستفسار من إعلان أو متجر يصل لمسؤول محدد وله حالة متابعة؟", "هل تحتاج تكاملًا مع متجرك الحالي بدل نقل المنتجات والطلبات إلى منصة جديدة؟", "من يراجع حالة الدفع والإلغاء والتسليم، وأين يظهر سجل التغيير؟"],
      en: ["Does each store or campaign inquiry reach an owner with a visible follow-up status?", "Can an existing storefront be integrated instead of migrated?", "Who reconciles payment, cancellation and delivery statuses, and where is the audit trail?"]
    },
    priorities: [
      { title: { ar: "متجر وعمليات طلبات", en: "Store and order operations" }, explanation: { ar: "نربط حالات الطلب والتأكيد والتجهيز والتسليم، مع فصل الطلب المُنشأ عن الطلب المدفوع أو المُسلّم. التكامل مع المنصات السعودية يعتمد على واجهاتها المتاحة.", en: "Model placed, confirmed, fulfilled and delivered orders as distinct states. Any storefront connector depends on that platform's documented API and permissions." } },
      { title: { ar: "واتساب ومتابعة العملاء", en: "WhatsApp and lead follow-up" }, explanation: { ar: "تنظيم استقبال الاستفسارات وتأهيلها وتحويلها للفريق، مع موافقات الرسائل وقواعد واضحة للتصعيد البشري.", en: "Qualify incoming inquiries, assign an owner and record follow-up outcomes; messaging permissions and human handoff are part of the design." } },
      { title: { ar: "Laravel وواجهات API", en: "Laravel and API architecture" }, explanation: { ar: "لوحة متابعة أو خدمات Backend تربط المتجر وCRM والنظام المحاسبي، مع اختبار حالات الفشل وإعادة المحاولة.", en: "Build a small backend integration or operations dashboard with clear failure handling, retries and reconciliation rather than uncontrolled sync." } }
    ],
    delivery: {
      ar: ["جلسة تحديد المشكلة ورسم مسار الطلب أو الاستفسار.", "خريطة البيانات والأنظمة والصلاحيات ونطاق Pilot صغير.", "اختبار قبول يشمل سيناريو طبيعي وفشل تكامل وتكرار الطلب.", "توثيق وتسليم مع حدود دعم وتكاليف تشغيل واضحة."],
      en: ["Map one real inquiry or order journey and its owner.", "Document integrations, data sources, permissions and a bounded pilot.", "Test happy path, API failure and duplicate submissions.", "Deliver handover notes with support and running-cost boundaries."]
    },
    questions: [
      { question: { ar: "هل لدى مافكس مكتب في السعودية؟", en: "Does Mavvix have a Saudi office?" }, answer: { ar: "التنفيذ حاليًا عن بُعد من مصر. يتم الاتفاق على الاجتماعات والمهام وساعات التواصل المناسبة لفريقك.", en: "Mavvix delivers remotely from Egypt. Meeting windows and reporting cadence are agreed for each engagement." } },
      { question: { ar: "هل يمكن ربط متجر سلة أو زد؟", en: "Can you integrate Salla or Zid?" }, answer: { ar: "نراجع أولًا واجهات API والصلاحيات وحالات الطلب المطلوبة. نؤكد قابلية الربط وتكلفته بعد فحص الحساب والتوثيق المتاح، وليس قبل ذلك.", en: "We first review available APIs, permissions and required order states. Feasibility and pricing are confirmed after technical discovery, not promised in advance." } },
      { question: { ar: "كيف تبدأ تكلفة المشروع؟", en: "How is a project quoted?" }, answer: { ar: "نبدأ بمشكلة واحدة ومخرجات قابلة للاختبار. بعد تحديد الأنظمة والاعتماديات، نقدم نطاقًا ومراحل وسعرًا واضحًا بدل رقم غير مبني على متطلبات.", en: "We scope one testable outcome, review dependencies and propose a milestone-based quote rather than an unqualified price." } }
    ]
  },
  {
    slug: "united-arab-emirates",
    countryCode: "AE",
    countryName: { ar: "الإمارات", en: "United Arab Emirates" },
    title: { ar: "تطوير مواقع وأنظمة CRM وأتمتة للشركات في الإمارات | مافكس", en: "Business Websites, CRM & Automations for UAE Teams | Mavvix" },
    description: { ar: "حلول عن بُعد للشركات في الإمارات: مواقع خدمات ثنائية اللغة، صفحات هبوط، إدارة Leads وربط Shopify وCRM عبر APIs عند توفرها.", en: "Remote bilingual websites, conversion pages, CRM lead routing and e-commerce integrations for UAE businesses, with clear handover and measurement." },
    eyebrow: { ar: "حلول رقمية للشركات في الإمارات · تنفيذ عن بُعد", en: "UAE businesses · Remote digital delivery" },
    headline: { ar: "موقعك يستقبل الاستفسار... لكن هل فيه نظام يحوله لفرصة بيع؟", en: "A lead-generating website needs a real follow-up process" },
    introduction: {
      ar: "شركات الخدمات والمتاجر في الإمارات قد تستقبل استفسارات بالعربي والإنجليزي من الموقع والواتساب والحملات. عندما يختفي مصدر الطلب أو لا يُكلَّف به شخص، تصير الزيارة مجرد رقم. نبدأ برحلة العميل من صفحة الخدمة إلى نموذج مؤهل، ثم نحدد كيف تنتقل البيانات إلى CRM أو فريق المبيعات مع تتبع لا يعتمد على عدد النقرات فقط.",
      en: "UAE service brands and stores often receive Arabic and English inquiries across websites, campaigns and WhatsApp. When lead source, qualification and ownership are disconnected, a visit never becomes an accountable sales opportunity. We design the journey from page to form or WhatsApp to CRM, then verify how handoffs are measured."
    },
    workingModel: { ar: "نعمل من مصر عن بُعد، ونحدد اجتماعات الفريق وتسليم الملفات ومناطق المسؤولية. اختيار بوابة الدفع أو نظام حفظ البيانات أو التتبع يخضع لمراجعة تقنية وخصوصية ومتطلبات النشاط؛ لا ندّعي تسجيلًا تجاريًا أو عنوانًا محليًا في الإمارات.", en: "Delivery is remote from Egypt with agreed meetings and handovers. Payment, data storage and tracking choices require technical and privacy review; we do not claim a UAE office or local registration." },
    buyingQuestions: {
      ar: ["هل صفحة الخدمة بالعربي والإنجليزي تشرح العرض نفسه لكل جمهور بوضوح؟", "هل فريق المبيعات يعرف مصدر الاستفسار وحالته والمسؤول عنه؟", "هل تستطيع قياس استفسار مؤهل أو حجز حقيقي بدل الاكتفاء بالزيارات؟"],
      en: ["Do Arabic and English service pages clearly explain the same offer to each audience?", "Can sales staff see inquiry source, owner and next action?", "Are qualified inquiries and confirmed bookings measured separately from traffic?"]
    },
    priorities: [
      { title: { ar: "مواقع الخدمات وصفحات التحويل", en: "Service sites and conversion pages" }, explanation: { ar: "صفحات سريعة توضح الخدمات والأعمال وشروط العرض، مع نموذج قصير مناسب للعميل ومسار تواصل واضح.", en: "Fast bilingual service pages with focused offers, trust signals grounded in real work and a short, relevant inquiry path." } },
      { title: { ar: "CRM وتوزيع الاستفسارات", en: "CRM and lead routing" }, explanation: { ar: "تحديد قواعد توزيع Leads ومراحل المتابعة والتنبيه عند غياب الرد، مع منع تكرار العملاء قدر الإمكان.", en: "Assign qualified inquiries by rules, track contact attempts and handoffs, and reconcile duplicate leads between channels." } },
      { title: { ar: "تكامل المتجر والتقارير", en: "Commerce integrations and reporting" }, explanation: { ar: "ربط منصة المتجر بالنظام الموجود، مثل Shopify أو CRM، بعد التأكد من صلاحيات API وخريطة المنتجات والطلبات.", en: "Connect a store such as Shopify to existing operations after confirming scopes, API limits, and the product/order data model." } }
    ],
    delivery: {
      ar: ["تحديد الجمهور واللغات وخطوة التحويل المطلوبة.", "تجهيز نسخة صفحة أو مسار Lead واحد للاختبار.", "توصيل النموذج أو الواتساب بنقطة متابعة موثوقة.", "مراجعة GA4 ووسم أحداث التواصل بدون إرسال بيانات شخصية إلى Analytics."],
      en: ["Define audiences, languages and the conversion that matters.", "Pilot one service page or lead flow before expanding.", "Connect forms or WhatsApp handoff to an accountable follow-up destination.", "Validate GA4 events without sending personal information to analytics."]
    },
    questions: [
      { question: { ar: "هل يمكن تنفيذ موقع لشركة في دبي أو أبوظبي عن بُعد؟", en: "Can you work with a Dubai or Abu Dhabi business remotely?" }, answer: { ar: "نعم، يمكن مناقشة مشروع عن بُعد حسب النطاق والاعتماديات. لا يوجد ادعاء بوجود مكتب داخل الإمارات، ويُتفق على التواصل والتسليم قبل البدء.", en: "Yes, subject to scope and access requirements. Delivery is remote from Egypt, with communication and milestones agreed beforehand." } },
      { question: { ar: "هل SEO وحده يضمن رسائل واتساب؟", en: "Does SEO alone guarantee WhatsApp inquiries?" }, answer: { ar: "لا. تحسين ظهور الصفحات يساعد في الاكتشاف، لكن حجم الطلب يعتمد على المنافسة وملاءمة العرض وثقة العميل وتجربة التواصل. نتتبع المؤشرات ونحسن بناءً عليها.", en: "No. Organic discovery depends on search demand and competition, while inquiries depend on the offer, trust and conversion experience. We measure and improve; no lead count is guaranteed." } },
      { question: { ar: "هل يمكن ربط Shopify أو CRM موجود؟", en: "Can you integrate an existing Shopify store or CRM?" }, answer: { ar: "نراجع المنصات وصلاحيات الوصول وحدود API أولًا، ثم نحدد مدى الربط المناسب وتكلفة التشغيل قبل التطوير.", en: "We inspect the current stack, access scopes and API limits, then propose a bounded integration and estimate operating costs." } }
    ]
  }
];

export function getGulfMarket(slug: string): GulfMarket | undefined {
  return gulfMarkets.find((market) => market.slug === slug);
}
