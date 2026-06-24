import { SeoEntry, SeoKey } from "@/lib/types";

const keywords = [
  "شركة برمجيات في مصر",
  "تصميم مواقع للشركات",
  "إنشاء متجر إلكتروني",
  "تجهيز متجر EasyOrders",
  "إدارة سوشيال ميديا",
  "شركة تسويق إلكتروني",
  "WhatsApp Automation",
  "تطوير أنظمة ويب",
];

export const seoEntries: Record<SeoKey, SeoEntry> = {
  home: {
    path: "",
    title: {
      ar: "Mavvix Software | برمجيات وتسويق رقمي للشركات",
      en: "Mavvix Software | Software and Digital Growth for Businesses",
    },
    description: {
      ar: "Mavvix تبني مواقع، متاجر، أنظمة، إدارة سوشيال، وحلول واتساب تساعد الشركات على البيع والنمو بدون وعود مبالغ فيها.",
      en: "Mavvix builds websites, stores, systems, social media operations, and WhatsApp flows that help businesses sell and grow without inflated promises.",
    },
    keywords,
  },
  about: {
    path: "/about",
    title: { ar: "عن Mavvix | شركة برمجيات ونمو رقمي", en: "About Mavvix | Software and Digital Growth Partner" },
    description: {
      ar: "تعرف على طريقة Mavvix في بناء البرمجيات والتسويق الرقمي حول أهداف البيزنس ورحلة العميل.",
      en: "Learn how Mavvix builds software and digital marketing around business goals and customer journeys.",
    },
    keywords,
  },
  services: {
    path: "/services",
    title: { ar: "خدمات Mavvix | مواقع، متاجر، سوشيال، واتساب", en: "Mavvix Services | Websites, Stores, Social, WhatsApp" },
    description: {
      ar: "خدمات برمجيات وتسويق رقمي واضحة بالمخرجات: مواقع، SaaS، EasyOrders، سوشيال ميديا، إعلانات، وأتمتة واتساب.",
      en: "Clear software and digital marketing services: websites, SaaS, EasyOrders, social media, ads, and WhatsApp automation.",
    },
    keywords,
  },
  softwareDevelopment: {
    path: "/services/software-development",
    title: { ar: "تطوير مواقع وأنظمة ويب | Mavvix Software", en: "Software Development and Web Systems | Mavvix" },
    description: {
      ar: "تطوير مواقع، Web Apps، SaaS، Dashboards، APIs، integrations، وتحسين أداء للشركات والمشاريع.",
      en: "Websites, web apps, SaaS platforms, dashboards, APIs, integrations, and performance optimization for businesses.",
    },
    keywords,
  },
  ecommerceEasyorders: {
    path: "/services/ecommerce-easyorders",
    title: { ar: "إنشاء وتجهيز متاجر EasyOrders | Mavvix", en: "EasyOrders Store Setup and E-commerce | Mavvix" },
    description: {
      ar: "تجهيز متجر EasyOrders للبيع: منتجات، شحن، دفع، واتساب، تتبع، تجربة طلب، وتدريب العميل.",
      en: "Prepare EasyOrders stores for selling with products, shipping, payments, WhatsApp, tracking, order journey, and training.",
    },
    keywords,
  },
  socialMedia: {
    path: "/services/social-media",
    title: { ar: "إدارة سوشيال ميديا للشركات | Mavvix", en: "Social Media Management for Businesses | Mavvix" },
    description: {
      ar: "خطة محتوى، أفكار، كابشن، تصميم، نشر، إعلانات حسب الباقة، وردود محددة حسب النطاق.",
      en: "Content planning, ideas, captions, design, publishing, ads by package, and clear reply limits by scope.",
    },
    keywords,
  },
  whatsappAutomation: {
    path: "/services/whatsapp-automation",
    title: { ar: "WhatsApp Automation وحلول واتساب بيزنس | Mavvix", en: "WhatsApp Automation and Business Flows | Mavvix" },
    description: {
      ar: "إعداد واتساب بيزنس، ردود تلقائية، تجميع leads، متابعة، broadcast planning، وربط بالنماذج والصفحات.",
      en: "WhatsApp Business setup, auto replies, lead collection, follow-up flows, broadcasts, and form or landing page integrations.",
    },
    keywords,
  },
  packages: {
    path: "/packages",
    title: { ar: "باقات Mavvix | سوشيال، EasyOrders، وبرمجيات", en: "Mavvix Packages | Social, EasyOrders, and Software" },
    description: {
      ar: "قارن باقات السوشيال، EasyOrders، والبرمجيات مع الأسعار التي تبدأ من، المخرجات، الاستثناءات، والمتطلبات.",
      en: "Compare social media, EasyOrders, and software packages with starts-from pricing, deliverables, exclusions, and requirements.",
    },
    keywords,
  },
  portfolio: {
    path: "/portfolio",
    title: { ar: "نماذج أعمال Mavvix | Project Models", en: "Mavvix Project Models | Selected Work Samples" },
    description: {
      ar: "نماذج أعمال قابلة للتخصيص توضح طريقة التفكير في المواقع، المتاجر، الأنظمة، السوشيال، وأتمتة واتساب.",
      en: "Editable project models that show how Mavvix approaches websites, stores, SaaS, social media, and automation.",
    },
    keywords,
  },
  process: {
    path: "/process",
    title: { ar: "طريقة عمل Mavvix | من الفكرة للإطلاق", en: "Mavvix Process | From Idea to Launch" },
    description: {
      ar: "طريقة عمل منظمة تبدأ بفهم الهدف وتنتهي بإطلاق واضح ودعم حسب الاتفاق.",
      en: "A structured process that starts with the business goal and ends with a clear launch and agreed support.",
    },
    keywords,
  },
  faq: {
    path: "/faq",
    title: { ar: "أسئلة شائعة | Mavvix Software", en: "FAQ | Mavvix Software" },
    description: {
      ar: "إجابات واضحة عن الأسعار، الإعلانات، الردود، EasyOrders، الدعم، التصوير، وضمان النتائج.",
      en: "Clear answers about pricing, ads, replies, EasyOrders, support, product photography, and result guarantees.",
    },
    keywords,
  },
  contact: {
    path: "/contact",
    title: { ar: "تواصل مع Mavvix | ابدأ مشروعك الآن", en: "Contact Mavvix | Start Your Project" },
    description: {
      ar: "أرسل تفاصيل مشروعك أو تحدث معنا على واتساب لتحديد أنسب خطوة أو Scope واضح.",
      en: "Send your project details or talk to us on WhatsApp to define the right next step or a clear scope.",
    },
    keywords,
  },
  privacyPolicy: {
    path: "/privacy-policy",
    title: { ar: "سياسة الخصوصية | Mavvix Software", en: "Privacy Policy | Mavvix Software" },
    description: {
      ar: "كيف تستخدم Mavvix بيانات نموذج التواصل للرد على استفسارات المشاريع فقط.",
      en: "How Mavvix uses contact form data only to respond to project inquiries.",
    },
  },
  terms: {
    path: "/terms",
    title: { ar: "الشروط والأحكام | Mavvix Software", en: "Terms and Conditions | Mavvix Software" },
    description: {
      ar: "الشروط الأساسية للتعامل مع Mavvix: النطاق، الأسعار، المواعيد، الرسوم الخارجية، والمسؤوليات.",
      en: "Core terms for working with Mavvix: scope, pricing, timelines, external fees, and responsibilities.",
    },
  },
};
