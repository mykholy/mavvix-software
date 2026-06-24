import { Service, ServicePage } from "@/lib/types";

export const services: Service[] = [
  {
    slug: "software-development",
    icon: "code",
    href: "/services/software-development",
    whatsappIntent: "software",
    title: { ar: "Software Development", en: "Software Development" },
    shortDescription: {
      ar: "مواقع وأنظمة ويب مبنية على احتياج واضح، من صفحة تعريفية إلى SaaS أو Dashboard.",
      en: "Websites and web systems built around a clear need, from company websites to SaaS and dashboards.",
    },
    outputs: {
      ar: ["موقع أو نظام قابل للتوسع", "تجربة مستخدم منظمة", "APIs وربط عند الحاجة"],
      en: ["Scalable website or system", "Structured user experience", "APIs and integrations when needed"],
    },
  },
  {
    slug: "ecommerce-easyorders",
    icon: "cart",
    href: "/services/ecommerce-easyorders",
    whatsappIntent: "easyorders",
    title: { ar: "E-commerce & EasyOrders", en: "E-commerce & EasyOrders" },
    shortDescription: {
      ar: "تجهيز متاجر واضحة وجاهزة للطلبات والإعلانات، خصوصاً EasyOrders.",
      en: "Clear stores prepared for orders and campaigns, especially EasyOrders setups.",
    },
    outputs: {
      ar: ["منتجات وأقسام منظمة", "رحلة طلب أوضح", "واتساب وتتبع حسب المتاح"],
      en: ["Organized products and categories", "Clearer order journey", "WhatsApp and tracking where available"],
    },
  },
  {
    slug: "easyorders-setup",
    icon: "boxes",
    href: "/services/ecommerce-easyorders",
    whatsappIntent: "easyorders",
    title: { ar: "EasyOrders Setup", en: "EasyOrders Setup" },
    shortDescription: {
      ar: "إعداد المتجر، المنتجات، الشحن، الدفع، الكوبونات، وتجربة الطلب قبل التسليم.",
      en: "Store settings, products, shipping, payments, coupons, and order testing before handoff.",
    },
    outputs: {
      ar: ["إعداد بيانات المتجر", "رفع منتجات", "اختبار طلب كامل"],
      en: ["Store data setup", "Product upload", "Full test order"],
    },
  },
  {
    slug: "social-media",
    icon: "megaphone",
    href: "/services/social-media",
    whatsappIntent: "social",
    title: { ar: "Social Media Management", en: "Social Media Management" },
    shortDescription: {
      ar: "خطة محتوى، أفكار، كابشن، تصميم، نشر، ومتابعة حسب الباقة.",
      en: "Content planning, ideas, captions, design, publishing, and follow-up by package.",
    },
    outputs: {
      ar: ["Calendar شهري", "تصميمات وكابشن", "تقارير وحدود رد واضحة"],
      en: ["Monthly calendar", "Designs and captions", "Reports and clear reply limits"],
    },
  },
  {
    slug: "paid-ads",
    icon: "chart",
    href: "/packages",
    whatsappIntent: "social",
    title: { ar: "Paid Ads", en: "Paid Ads" },
    shortDescription: {
      ar: "إعداد وإدارة حملات حسب الباقة مع تتبع قابل للقياس، بدون ضمان نتائج وهمية.",
      en: "Campaign setup and management by package with measurable tracking, without fake guarantees.",
    },
    outputs: {
      ar: ["Campaign setup", "متابعة وتحسين", "قياس Cost per lead عند توفر البيانات"],
      en: ["Campaign setup", "Monitoring and optimization", "Cost-per-lead tracking when data is available"],
    },
  },
  {
    slug: "whatsapp-automation",
    icon: "bot",
    href: "/services/whatsapp-automation",
    whatsappIntent: "general",
    title: { ar: "WhatsApp Automation", en: "WhatsApp Automation" },
    shortDescription: {
      ar: "تنظيم الردود، جمع الـ leads، والمتابعة بدلاً من ضياع الرسائل.",
      en: "Organize replies, collect leads, and improve follow-up instead of losing conversations.",
    },
    outputs: {
      ar: ["ردود تلقائية", "Lead collection", "ربط بالنماذج أو الصفحات"],
      en: ["Auto replies", "Lead collection", "Forms or landing pages integration"],
    },
  },
  {
    slug: "landing-pages",
    icon: "spark",
    href: "/packages",
    whatsappIntent: "software",
    title: { ar: "Landing Pages", en: "Landing Pages" },
    shortDescription: {
      ar: "صفحة حملة أو خدمة واحدة مصممة لجمع leads وتحويل الزائر لخطوة واضحة.",
      en: "A focused campaign or service page designed to collect leads and drive a clear next action.",
    },
    outputs: {
      ar: ["Copy تسويقي", "نموذج وواتساب", "Pixel / Analytics حسب الحاجة"],
      en: ["Conversion copy", "Form and WhatsApp", "Pixel / Analytics as needed"],
    },
  },
  {
    slug: "business-automation",
    icon: "workflow",
    href: "/services/whatsapp-automation",
    whatsappIntent: "general",
    title: { ar: "Business Automation", en: "Business Automation" },
    shortDescription: {
      ar: "ربط نماذج، Google Sheets، CRM بسيط، أو خطوات متابعة تناسب طريقة شغلك.",
      en: "Connect forms, Google Sheets, simple CRM flows, or follow-up steps that fit your operations.",
    },
    outputs: {
      ar: ["تقليل العمل اليدوي", "تنظيم البيانات", "متابعة أسهل"],
      en: ["Less manual work", "Organized data", "Easier follow-up"],
    },
  },
];

export const servicePages: ServicePage[] = [
  {
    ...services[0],
    eyebrow: { ar: "تطوير برمجيات", en: "Software Development" },
    headline: {
      ar: "مواقع وأنظمة ويب مبنية على احتياج البيزنس، مش على شكل الواجهة فقط.",
      en: "Websites and systems built around business needs, not just interface screens.",
    },
    body: {
      ar: "نبدأ بفهم الهدف، المستخدم، وطريقة التشغيل. بعدها نحدد الـ scope ونبني موقع أو نظام يساعد العميل يطلب، الفريق يتابع، والإدارة تقيس.",
      en: "We start by understanding the goal, users, and operating flow. Then we define the scope and build a website or system that helps customers act, teams follow up, and management measure.",
    },
    suitedFor: {
      ar: ["الشركات", "أصحاب المشاريع", "المتاجر", "المنصات التعليمية", "الخدمات الرقمية", "الأنظمة الداخلية للشركات"],
      en: ["Companies", "Founders", "Stores", "Education platforms", "Digital services", "Internal business systems"],
    },
    includes: {
      ar: ["تطوير مواقع احترافية", "Web Applications", "SaaS Platforms", "Dashboards", "Admin Panels", "APIs", "Integrations", "Payment Integration", "Performance Optimization", "Maintenance & Support"],
      en: ["Professional websites", "Web applications", "SaaS platforms", "Dashboards", "Admin panels", "APIs", "Integrations", "Payment integration", "Performance optimization", "Maintenance and support"],
    },
    technologies: ["Laravel", "PHP", "Vue/Nuxt", "React/Next", "MySQL", "APIs", "Cloud Hosting"],
  },
  {
    ...services[1],
    eyebrow: { ar: "متاجر إلكترونية", en: "E-commerce" },
    headline: {
      ar: "متجر جاهز للبيع من أول يوم تشغيل.",
      en: "A store prepared to sell from day one.",
    },
    body: {
      ar: "نساعدك تجهز المتجر بشكل واضح: المنتجات، الأقسام، الشحن، الدفع، واتساب، التتبع، وتجربة الطلب على الموبايل قبل إطلاق الإعلانات.",
      en: "We help prepare your store clearly: products, categories, shipping, payments, WhatsApp, tracking, and mobile order journey before running campaigns.",
    },
    suitedFor: {
      ar: ["E-commerce brands", "المتاجر المحلية", "منتجات التجميل", "الأزياء", "الأغذية", "المنتجات المتخصصة"],
      en: ["E-commerce brands", "Local stores", "Beauty products", "Fashion", "Food products", "Specialized products"],
    },
    includes: {
      ar: ["إنشاء متجر جاهز للبيع", "تنظيم المنتجات", "ضبط الشحن والدفع", "تحسين تجربة الطلب", "تجهيز المتجر للإعلانات", "ربط واتساب", "ربط أدوات التتبع", "تدريب العميل على الإدارة"],
      en: ["Ready-to-sell store setup", "Product organization", "Shipping and payment setup", "Order journey improvement", "Ad-readiness setup", "WhatsApp connection", "Tracking tools", "Client training"],
    },
  },
  {
    ...services[3],
    eyebrow: { ar: "إدارة سوشيال ميديا", en: "Social Media Management" },
    headline: {
      ar: "إدارة سوشيال تربط المحتوى بالبيع، لا بمجرد النشر.",
      en: "Social media management that connects content to sales, not just posting.",
    },
    body: {
      ar: "نرتب المحتوى حول النشاط، العروض، الأسئلة المتكررة، ونقاط القرار عند العميل. الردود والإعلانات لها حدود واضحة حسب الباقة.",
      en: "We organize content around the business, offers, repeated questions, and customer decision points. Replies and ads have clear limits by package.",
    },
    suitedFor: {
      ar: ["متاجر", "عيادات", "مطاعم وكافيهات", "خدمات محلية", "براندات ناشئة"],
      en: ["Stores", "Clinics", "Restaurants and cafes", "Local services", "Emerging brands"],
    },
    includes: {
      ar: ["خطة محتوى", "أفكار", "كتابة كابشن", "تصميم", "نشر", "متابعة تفاعل", "إعلانات حسب الباقة", "تقرير أداء"],
      en: ["Content plan", "Ideas", "Captions", "Design", "Publishing", "Engagement follow-up", "Ads by package", "Performance report"],
    },
    notes: {
      ar: ["خدمة الرد على الرسائل والكومنتات محددة بعدد تفاعلات وساعات عمل حسب الباقة.", "خدمة العملاء الكاملة أو متابعة الطلبات ليست جزءاً من الإدارة إلا باتفاق منفصل."],
      en: ["Replying to messages and comments is limited by interaction count and working hours per package.", "Full customer service or order follow-up is not included unless agreed separately."],
    },
  },
  {
    ...services[5],
    eyebrow: { ar: "واتساب وأتمتة", en: "WhatsApp Automation" },
    headline: {
      ar: "نظّم محادثات واتساب بدل ما تضيع الـ leads بين الرسائل.",
      en: "Organize WhatsApp conversations instead of losing leads between messages.",
    },
    body: {
      ar: "نصمم تدفق بسيط وواضح للردود، جمع البيانات، المتابعة، وربط واتساب بالنماذج أو صفحات الهبوط حسب حالة العميل.",
      en: "We design a clear flow for replies, data collection, follow-up, and WhatsApp integration with forms or landing pages based on your situation.",
    },
    suitedFor: {
      ar: ["فرق مبيعات صغيرة", "متاجر", "خدمات تعتمد على leads", "حجوزات واستفسارات", "حملات إعلانية"],
      en: ["Small sales teams", "Stores", "Lead-based services", "Bookings and inquiries", "Ad campaigns"],
    },
    includes: {
      ar: ["WhatsApp Business setup", "Auto replies", "Lead collection", "Basic CRM flow", "Follow-up reminders", "Broadcast planning", "Integration with forms / landing pages", "Official and non-official workflows حسب الحالة"],
      en: ["WhatsApp Business setup", "Auto replies", "Lead collection", "Basic CRM flow", "Follow-up reminders", "Broadcast planning", "Integration with forms / landing pages", "Official and non-official workflows depending on the case"],
    },
    notes: {
      ar: ["الحل الرسمي هو الأفضل من ناحية الاستقرار والامتثال.", "لا نعد بضمان عدم الحظر في الحلول غير الرسمية."],
      en: ["Official workflows are better for stability and compliance.", "We do not promise ban-proof non-official workflows."],
    },
  },
];
