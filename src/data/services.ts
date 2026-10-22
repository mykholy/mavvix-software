import { Service, ServicePage } from "@/lib/types";
import { expandedServicePages } from "@/data/expanded-services";

export const services: Service[] = [
  {
    slug: "software-development",
    icon: "code",
    href: "/services/software-development",
    whatsappIntent: "software",
    title: { ar: "تطوير الأنظمة والمواقع", en: "Software Development" },
    shortDescription: {
      ar: "أنظمة ويب ومواقع ولوحات تحكم مبنية حول احتياج تشغيلي واضح، وليس واجهة شكلها جيد فقط.",
      en: "Web systems, websites, and dashboards built around a clear operational need, not just a good-looking interface.",
    },
    outputs: {
      ar: ["نطاق عمل واضح", "واجهة وتجربة استخدام منظمة", "ربط وتكامل عند الحاجة"],
      en: ["Clear project scope", "Structured UX and interface", "Integrations when needed"],
    },
  },
  {
    slug: "ecommerce-stores",
    icon: "cart",
    href: "/services/ecommerce-stores",
    whatsappIntent: "store",
    title: { ar: "المتاجر الإلكترونية", en: "E-commerce Stores" },
    shortDescription: {
      ar: "تجهيز متجر واضح للبيع: منتجات، أقسام، شحن، دفع، واتساب، وتتبع قبل إطلاق الحملات.",
      en: "Prepare a clear store for selling: products, categories, shipping, payments, WhatsApp, and tracking before campaigns.",
    },
    outputs: {
      ar: ["منتجات وأقسام منظمة", "رحلة طلب أوضح", "تتبع وواتساب حسب المتاح"],
      en: ["Organized products and categories", "Clearer order journey", "Tracking and WhatsApp where available"],
    },
  },
  {
    slug: "store-setup",
    icon: "boxes",
    href: "/services/ecommerce-stores",
    whatsappIntent: "store",
    title: { ar: "تجهيز المتاجر", en: "Store Setup" },
    shortDescription: {
      ar: "إعداد بيانات المتجر والمنتجات والعروض وسياسات الشحن والاسترجاع وتجربة الطلب قبل التسليم.",
      en: "Set up store data, products, offers, shipping and return policies, and test the order journey before handoff.",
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
    title: { ar: "إدارة السوشيال ميديا", en: "Social Media Management" },
    shortDescription: {
      ar: "خطة محتوى وأفكار وكابشن وتصميم ونشر ومتابعة بحدود واضحة حسب الباقة.",
      en: "Content planning, ideas, captions, design, publishing, and follow-up with clear package limits.",
    },
    outputs: {
      ar: ["تقويم محتوى شهري", "تصميمات وكابشن", "تقارير وحدود رد معلنة"],
      en: ["Monthly content calendar", "Designs and captions", "Reports and stated reply limits"],
    },
  },
  {
    slug: "paid-ads",
    icon: "chart",
    href: "/packages",
    whatsappIntent: "social",
    title: { ar: "الإعلانات المدفوعة", en: "Paid Ads" },
    shortDescription: {
      ar: "إعداد وإدارة حملات حسب الباقة مع قياس واضح، بدون وعود بيع أو نتائج غير واقعية.",
      en: "Campaign setup and management by package with clear measurement, without sales promises or unrealistic claims.",
    },
    outputs: {
      ar: ["إعداد حملات", "متابعة وتحسين", "قياس تكلفة العميل المحتمل عند توفر البيانات"],
      en: ["Campaign setup", "Monitoring and optimization", "Cost-per-lead tracking when data is available"],
    },
  },
  {
    slug: "whatsapp-automation",
    icon: "bot",
    href: "/services/whatsapp-automation",
    whatsappIntent: "general",
    title: { ar: "أتمتة واتساب", en: "WhatsApp Automation" },
    shortDescription: {
      ar: "تنظيم الردود وجمع بيانات العملاء المحتملين والمتابعة بدل ضياع الرسائل بين المحادثات.",
      en: "Organize replies, collect leads, and improve follow-up instead of losing conversations.",
    },
    outputs: {
      ar: ["ردود تلقائية", "جمع بيانات العملاء", "ربط بالنماذج أو صفحات الهبوط"],
      en: ["Auto replies", "Lead collection", "Forms or landing pages integration"],
    },
  },
  {
    slug: "landing-pages",
    icon: "spark",
    href: "/packages",
    whatsappIntent: "software",
    title: { ar: "صفحات الهبوط", en: "Landing Pages" },
    shortDescription: {
      ar: "صفحة حملة أو خدمة واحدة مصممة لتحويل الزائر إلى رسالة واتساب أو نموذج تواصل واضح.",
      en: "A focused campaign or service page designed to turn visitors into a WhatsApp message or qualified form submission.",
    },
    outputs: {
      ar: ["محتوى تسويقي", "نموذج وواتساب", "ربط تتبع حسب الحاجة"],
      en: ["Conversion copy", "Form and WhatsApp", "Tracking setup as needed"],
    },
  },
  {
    slug: "business-automation",
    icon: "workflow",
    href: "/services/whatsapp-automation",
    whatsappIntent: "general",
    title: { ar: "أتمتة الأعمال", en: "Business Automation" },
    shortDescription: {
      ar: "ربط النماذج والجداول وتدفقات المتابعة البسيطة لتقليل العمل اليدوي وتنظيم البيانات.",
      en: "Connect forms, sheets, and simple follow-up flows to reduce manual work and organize data.",
    },
    outputs: {
      ar: ["عمل يدوي أقل", "بيانات منظمة", "متابعة أسهل"],
      en: ["Less manual work", "Organized data", "Easier follow-up"],
    },
  },
];

export const servicePages: ServicePage[] = [
  {
    ...services[0],
    eyebrow: { ar: "برمجيات وأنظمة", en: "Software Development" },
    headline: {
      ar: "نطوّر أنظمة ومواقع تخدم التشغيل والبيع، لا مجرد صفحات للعرض.",
      en: "We build systems and websites that support operations and sales, not just pages for display.",
    },
    body: {
      ar: "نبدأ بفهم الهدف وطريقة التشغيل والمستخدمين، ثم نحدد النطاق ونبني موقعًا أو نظامًا يساعد العميل يتواصل، والفريق يتابع، والإدارة تقيس. هذا المسار مناسب للشركات التي تحتاج حلًا منظمًا قابلًا للتوسع.",
      en: "We start by understanding the goal, operating flow, and users. Then we define the scope and build a website or system that helps customers act, teams follow up, and management measure. This suits businesses that need a structured and scalable solution.",
    },
    suitedFor: {
      ar: ["الشركات", "أصحاب المشاريع", "المتاجر", "المنصات التعليمية", "الخدمات الرقمية", "الأنظمة الداخلية للشركات"],
      en: ["Companies", "Founders", "Stores", "Education platforms", "Digital services", "Internal business systems"],
    },
    includes: {
      ar: ["تطوير مواقع احترافية", "تطبيقات ويب", "منصات SaaS", "لوحات تحكم", "واجهات إدارة", "واجهات برمجة تطبيقات", "تكاملات خارجية", "ربط دفع عند الحاجة", "تحسين الأداء", "صيانة ودعم حسب الاتفاق"],
      en: ["Professional websites", "Web applications", "SaaS platforms", "Dashboards", "Admin panels", "APIs", "External integrations", "Payment integration when needed", "Performance optimization", "Maintenance and support by agreement"],
    },
    technologies: ["Laravel", "PHP", "Vue/Nuxt", "React/Next", "MySQL", "APIs", "Cloud Hosting"],
  },
  {
    ...services[1],
    eyebrow: { ar: "متاجر إلكترونية", en: "E-commerce Stores" },
    headline: {
      ar: "متجر مرتب من أول يوم: منتجات واضحة، طلب أسهل، وقياس جاهز.",
      en: "A store prepared from day one: clear products, easier ordering, and ready measurement.",
    },
    body: {
      ar: "نجهز المتجر بشكل عملي بدون ربطه بمنصة محددة: تنظيم المنتجات، الأقسام، طرق الشحن والدفع، واتساب، أدوات التتبع، وتجربة الطلب على الموبايل. الهدف أن يكون المتجر مفهومًا للعميل وجاهزًا للحملات.",
      en: "We prepare stores in a platform-neutral way: products, categories, shipping, payments, WhatsApp, tracking tools, and the mobile order journey. The goal is a store that customers understand and campaigns can measure.",
    },
    suitedFor: {
      ar: ["براندات التجارة الإلكترونية", "المتاجر المحلية", "الأزياء", "منتجات التجميل", "الأغذية", "المنتجات المتخصصة"],
      en: ["E-commerce brands", "Local stores", "Fashion", "Beauty products", "Food products", "Specialized products"],
    },
    includes: {
      ar: ["إنشاء وتجهيز متجر جاهز للبيع", "تنظيم المنتجات", "ضبط الشحن والدفع", "تحسين تجربة الطلب", "تجهيز المتجر للإعلانات", "ربط واتساب", "ربط أدوات التتبع", "تدريب العميل على الإدارة"],
      en: ["Ready-to-sell store setup", "Product organization", "Shipping and payment setup", "Order journey improvement", "Ad-readiness setup", "WhatsApp connection", "Tracking tools", "Client training"],
    },
  },
  {
    ...services[3],
    eyebrow: { ar: "إدارة سوشيال ميديا", en: "Social Media Management" },
    headline: {
      ar: "إدارة سوشيال تربط المحتوى بعرض واضح، لا مجرد نشر تصميمات.",
      en: "Social media management that connects content to a clear offer, not just posting designs.",
    },
    body: {
      ar: "نرتب المحتوى حول النشاط والعروض والأسئلة المتكررة ونقاط القرار عند العميل. الردود والإعلانات لها حدود واضحة حسب الباقة حتى يعرف العميل ما هو شامل وما هو خارج النطاق.",
      en: "We organize content around the business, offers, repeated questions, and customer decision points. Replies and ads have clear limits by package so the scope stays clear.",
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
      ar: ["خدمة الرد على الرسائل والكومنتات محددة بعدد تفاعلات وساعات عمل حسب الباقة.", "خدمة العملاء الكاملة أو متابعة الطلبات ليست جزءًا من الإدارة إلا باتفاق منفصل."],
      en: ["Replying to messages and comments is limited by interaction count and working hours per package.", "Full customer service or order follow-up is not included unless agreed separately."],
    },
  },
  {
    ...services[5],
    eyebrow: { ar: "واتساب وأتمتة", en: "WhatsApp Automation" },
    headline: {
      ar: "نظم محادثات واتساب بدل ما تضيع بيانات العملاء بين الرسائل.",
      en: "Organize WhatsApp conversations instead of losing lead data between messages.",
    },
    body: {
      ar: "نصمم تدفقًا واضحًا للردود وجمع البيانات والمتابعة وربط واتساب بالنماذج أو صفحات الهبوط حسب حالة العميل. الحل الرسمي أفضل من ناحية الاستقرار والامتثال، ولا نعد بضمان عدم الحظر في الحلول غير الرسمية.",
      en: "We design a clear flow for replies, data collection, follow-up, and WhatsApp integration with forms or landing pages. Official workflows are better for stability and compliance, and we do not promise ban-proof non-official workflows.",
    },
    suitedFor: {
      ar: ["فرق مبيعات صغيرة", "متاجر", "خدمات تعتمد على العملاء المحتملين", "حجوزات واستفسارات", "حملات إعلانية"],
      en: ["Small sales teams", "Stores", "Lead-based services", "Bookings and inquiries", "Ad campaigns"],
    },
    includes: {
      ar: ["إعداد واتساب بيزنس", "ردود تلقائية", "جمع بيانات العملاء", "تدفق متابعة بسيط", "تذكيرات متابعة", "تخطيط رسائل جماعية", "ربط بالنماذج أو صفحات الهبوط", "اختيار الحل الرسمي أو غير الرسمي حسب الحالة"],
      en: ["WhatsApp Business setup", "Auto replies", "Lead collection", "Simple follow-up flow", "Follow-up reminders", "Broadcast planning", "Integration with forms or landing pages", "Official or non-official workflows depending on the case"],
    },
    notes: {
      ar: ["الحل الرسمي هو الأفضل من ناحية الاستقرار والامتثال.", "لا نعد بضمان عدم الحظر في الحلول غير الرسمية."],
      en: ["Official workflows are better for stability and compliance.", "We do not promise ban-proof non-official workflows."],
    },
  },
];

// Keep general service discovery aligned with the dedicated, localized service pages.
const existingSlugs=new Set(services.map(x=>x.slug));
for(const item of expandedServicePages){
 if(!existingSlugs.has(item.slug)){
  services.push({slug:item.slug,icon:item.icon,href:item.href,whatsappIntent:item.whatsappIntent,title:item.title,shortDescription:item.shortDescription,outputs:item.outputs});
 }
 const existing=services.find(x=>x.slug===item.slug);
 if(existing)existing.href=item.href;
 servicePages.push(item);
}
