import { Industry, ProcessStep } from "@/lib/types";

export const industries: Industry[] = [
  {
    title: { ar: "براندات التجارة الإلكترونية", en: "E-commerce brands" },
    description: {
      ar: "نرتب المتجر ورحلة الطلب وواتساب والتتبع حتى تصبح الحملات قابلة للقياس والتحسين.",
      en: "We structure the store, order journey, WhatsApp, and tracking so campaigns can be measured and improved.",
    },
  },
  {
    title: { ar: "العيادات", en: "Clinics" },
    description: {
      ar: "نساعد العيادة تعرض خدماتها بوضوح وتستقبل الاستفسارات والحجوزات في مسار منظم.",
      en: "We help clinics present services clearly and receive inquiries or bookings in an organized flow.",
    },
  },
  {
    title: { ar: "المطاعم والكافيهات", en: "Restaurants and cafes" },
    description: {
      ar: "نرتب ظهور المنيو والعروض والمحتوى والطلب أو الحجز من السوشيال وواتساب.",
      en: "We organize menus, offers, content, and ordering or booking from social and WhatsApp.",
    },
  },
  {
    title: { ar: "منصات التعليم", en: "Education platforms" },
    description: {
      ar: "نبني صفحات تسجيل ولوحات متابعة وتدفقات دفع تناسب الدورات والخدمات التعليمية.",
      en: "We build registration pages, dashboards, and payment flows for courses and education services.",
    },
  },
  {
    title: { ar: "شركات الخدمات", en: "Service businesses" },
    description: {
      ar: "نحوّل الخدمة إلى عرض واضح وصفحة مقنعة ونموذج تواصل يجمع بيانات مفيدة.",
      en: "We turn services into clear offers, persuasive pages, and forms that collect useful lead data.",
    },
  },
  {
    title: { ar: "البراندات المحلية", en: "Local brands" },
    description: {
      ar: "نرتب شكل الظهور والمحتوى وصفحات البيع بما يناسب السوق المصري والخليجي.",
      en: "We structure brand presence, content, and sales pages for Egyptian and Gulf markets.",
    },
  },
  {
    title: { ar: "الشركات الناشئة", en: "Startups" },
    description: {
      ar: "نساعد في إطلاق نموذج أولي أو صفحة اختبار سوق بدون بناء أكبر من الاحتياج.",
      en: "We help launch MVPs or market-test pages without overbuilding too early.",
    },
  },
  {
    title: { ar: "العقارات والحجوزات", en: "Real estate and booking businesses" },
    description: {
      ar: "نجهز صفحات جمع عملاء ونماذج وواتساب لفرز الاستفسارات والمتابعة.",
      en: "We prepare lead generation pages and WhatsApp forms for qualification and follow-up.",
    },
  },
];

export const successMetrics = [
  { ar: "نقرات واتساب", en: "WhatsApp clicks" },
  { ar: "إرسال نماذج التواصل", en: "Form submissions" },
  { ar: "نقرات الباقات", en: "Package CTA clicks" },
  { ar: "جودة العملاء المحتملين", en: "Lead quality" },
  { ar: "سرعة الصفحة", en: "Page speed" },
  { ar: "رحلة الطلب داخل المتجر", en: "Store order journey" },
  { ar: "معدل التفاعل", en: "Engagement rate" },
  { ar: "أداء الحملات", en: "Campaign performance" },
  { ar: "تكلفة العميل المحتمل", en: "Cost per lead" },
  { ar: "أحداث التحويل", en: "Conversion events" },
];

export const beforeWeStartItems = [
  { ar: "هدف البيزنس", en: "Business goal" },
  { ar: "الجمهور المستهدف", en: "Target audience" },
  { ar: "الخدمة المطلوبة", en: "Required service" },
  { ar: "نطاق العمل", en: "Scope" },
  { ar: "المخرجات", en: "Deliverables" },
  { ar: "المدة", en: "Timeline" },
  { ar: "ما هو شامل", en: "What is included" },
  { ar: "ما هو غير شامل", en: "What is not included" },
  { ar: "الخطوة التالية", en: "Next action" },
];

export const dontPromiseItems = [
  { ar: "نحدد أهدافًا قابلة للقياس ومؤشرات نجاح مناسبة لكل مشروع.", en: "Define measurable goals and useful success metrics for each engagement." },
  { ar: "نربط حملات الإعلانات بخطة اختبار وميزانية واضحة وأحداث تحويل دقيقة.", en: "Connect advertising plans to a practical test budget and measurable conversions." },
  { ar: "نوضح مستوى الدعم وساعات الاستجابة والمهام المشمولة قبل التعاقد.", en: "Agree on support levels, response windows and covered work before starting." },
  { ar: "نوثّق أدوار الفريق ومسؤوليات الطلبات والشحن والتكاملات ضمن النطاق.", en: "Document ownership for orders, shipping, integrations and operations." },
  { ar: "نعتمد على نتائج قابلة للتحقق ونحترم سرية بيانات العملاء والمشروعات.", en: "Use verifiable evidence while protecting client and project confidentiality." },
  { ar: "نتفق على المخرجات ومراحل المراجعة ومعايير القبول قبل التنفيذ.", en: "Agree on deliverables, review milestones and acceptance criteria up front." },
];

export const processSteps: ProcessStep[] = [
  {
    title: { ar: "مكالمة اكتشاف", en: "Discovery Call" },
    description: { ar: "نفهم النشاط والهدف والتحدي الحالي.", en: "We understand the business, goal, and current challenge." },
  },
  {
    title: { ar: "تحليل وتحديد النطاق", en: "Analysis & Scope" },
    description: { ar: "نحدد المطلوب والمخرجات وحدود التنفيذ.", en: "We define requirements, deliverables, and execution boundaries." },
  },
  {
    title: { ar: "عرض واضح", en: "Proposal" },
    description: { ar: "نرسل عرضًا واضحًا بالمدة والسعر وما هو شامل وغير شامل.", en: "We send a clear proposal with timeline, pricing, included and excluded items." },
  },
  {
    title: { ar: "تصميم أو تخطيط", en: "Design / Planning" },
    description: { ar: "نرتب الواجهة أو خطة المحتوى أو تدفق النظام.", en: "We map the interface, content plan, or system flow." },
  },
  {
    title: { ar: "تنفيذ", en: "Development / Execution" },
    description: { ar: "نبدأ التنفيذ بتواصل واضح ومراحل مراجعة.", en: "We execute with clear communication and review stages." },
  },
  {
    title: { ar: "مراجعة", en: "Review" },
    description: { ar: "نراجع التفاصيل والتجربة قبل الإطلاق.", en: "We review the details and experience before launch." },
  },
  {
    title: { ar: "إطلاق", en: "Launch" },
    description: { ar: "نطلق المشروع بعد الاختبار وتجهيز التتبع.", en: "We launch after testing and tracking setup." },
  },
  {
    title: { ar: "دعم", en: "Support" },
    description: { ar: "الدعم يتم حسب الباقة أو الاتفاق.", en: "Support follows the package or agreement." },
  },
];
