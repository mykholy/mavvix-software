import { siteConfig } from "@/lib/site";
import { SeoEntry, SeoKey } from "@/lib/types";

const keywords = siteConfig.defaultKeywords;

export const seoEntries: Record<SeoKey, SeoEntry> = {
  home: {
    path: "",
    title: {
      ar: "مافكس للبرمجيات | مواقع ومتاجر وأنظمة وأتمتة للشركات",
      en: "Mavvix Software | Websites, Business Systems & Automation",
    },
    description: {
      ar: "مافكس تطور مواقع وصفحات هبوط ومتاجر وأنظمة أعمال، وتربط الاستفسارات والحجوزات والمتابعة بأتمتة وتكاملات تناسب نشاطك في مصر.",
      en: "Mavvix builds websites, landing pages, e-commerce stores and business systems with practical automation, Laravel APIs and clear delivery scope.",
    },
    keywords,
  },
  about: {
    path: "/about",
    title: { ar: "عن مافكس للبرمجيات | فريق يفهم الأنظمة والبيزنس", en: "About Mavvix | Software and Business-Focused Delivery" },
    description: {
      ar: "تعرف على طريقة مافكس في بناء البرمجيات والتجارب الرقمية حول أهداف البيزنس ورحلة العميل.",
      en: "Learn how Mavvix builds software and digital experiences around business goals and customer journeys.",
    },
    keywords,
  },
  services: {
    path: "/services",
    title: { ar: "خدمات مافكس | أنظمة، مواقع، متاجر، سوشيال، واتساب", en: "Mavvix Services | Systems, Websites, Stores, Social, WhatsApp" },
    description: {
      ar: "خدمات برمجيات وتسويق رقمي واضحة بالمخرجات: أنظمة ويب، مواقع، متاجر إلكترونية، سوشيال ميديا، إعلانات، وأتمتة واتساب.",
      en: "Clear software and digital marketing services: web systems, websites, e-commerce stores, social media, ads, and WhatsApp automation.",
    },
    keywords,
  },
  insights: {
    path: "/insights",
    title: { ar: "مقالات وأدلة اختيار الأنظمة والتكاملات | مافكس", en: "Software Guides & Engineering Insights | Mavvix" },
    description: { ar: "أدلة عملية لاختيار الأنظمة، المقارنة بين الأوفلاين والسحابي، ربط المتاجر ومراكز الصيانة، وإدارة الحجوزات والتدريب.", en: "Practical guides to software buying, offline versus cloud systems, Laravel delivery, workshop management and reliable business integrations." },
    keywords: ["دليل اختيار برنامج", "مقالات برمجيات الشركات", "software buying guide", "business systems", "Laravel engineering"],
  },
  solutions: {
    path: "/solutions",
    title: { ar: "حلول وأنظمة للشركات حسب النشاط | مافكس", en: "Business Systems by Industry | Mavvix" },
    description: { ar: "أدلة أنظمة الصيانة والتوزيع والعيادات ومراكز التدريب والخدمات الميدانية والمتاجر وتحديد متى تحتاج تطويرًا خاصًا.", en: "Explore practical system requirements for maintenance, wholesale, field services, clinics, training centers and e-commerce." },
    keywords: ["أنظمة إدارة الشركات", "برنامج مركز صيانة", "برنامج مركز تدريب", "business systems integration"],
  },
  partners: {
    path: "/partners",
    title: {
      ar: "شراكات تنفيذ Laravel وBackend للوكالات | مافكس",
      en: "White-Label Laravel & Backend Agency Partner | Mavvix",
    },
    description: {
      ar: "شريك تنفيذ Backend لوكالات التصميم والتطوير: Laravel، تكاملات API، تحسين الأداء، وتجربة مدفوعة بنطاق واضح قبل عقود التنفيذ المستمرة.",
      en: "White-label Laravel and backend delivery for digital agencies: API integrations, reliability, scoped paid pilots and reserved engineering capacity.",
    },
    keywords: [
      "white label Laravel development",
      "backend development partner",
      "agency backend outsourcing",
      "Laravel API integration",
      "شراكات تنفيذ تقني",
      "تنفيذ Laravel للوكالات",
    ],
  },
  softwareDevelopment: {
    path: "/services/software-development",
    title: { ar: "تطوير أنظمة ويب ومواقع للشركات | مافكس للبرمجيات", en: "Software Development and Web Systems | Mavvix" },
    description: {
      ar: "تطوير مواقع، تطبيقات ويب، منصات SaaS، لوحات تحكم، واجهات إدارة، تكاملات، وتحسين أداء للشركات والمشاريع.",
      en: "Websites, web apps, SaaS platforms, dashboards, admin panels, integrations, and performance optimization for businesses.",
    },
    keywords,
  },
  ecommerceStores: {
    path: "/services/ecommerce-stores",
    title: { ar: "إنشاء وتجهيز متاجر إلكترونية | مافكس للبرمجيات", en: "E-commerce Store Setup and Optimization | Mavvix" },
    description: {
      ar: "تجهيز متاجر إلكترونية للبيع: منتجات، أقسام، شحن، دفع، واتساب، تتبع، تجربة طلب، وتدريب على الإدارة.",
      en: "Prepare e-commerce stores for selling with products, categories, shipping, payments, WhatsApp, tracking, order journey, and training.",
    },
    keywords,
  },
  socialMedia: {
    path: "/services/social-media",
    title: { ar: "إدارة سوشيال ميديا للشركات | مافكس", en: "Social Media Management for Businesses | Mavvix" },
    description: {
      ar: "خطة محتوى، أفكار، كابشن، تصميم، نشر، إعلانات حسب الباقة، وحدود ردود واضحة حسب النطاق.",
      en: "Content planning, ideas, captions, design, publishing, ads by package, and clear reply limits by scope.",
    },
    keywords,
  },
  whatsappAutomation: {
    path: "/services/whatsapp-automation",
    title: { ar: "أتمتة واتساب وتنظيم المحادثات | مافكس", en: "WhatsApp Automation and Business Flows | Mavvix" },
    description: {
      ar: "إعداد واتساب بيزنس، ردود تلقائية، تجميع بيانات العملاء المحتملين، متابعة، رسائل منظمة، وربط بالنماذج وصفحات الهبوط.",
      en: "WhatsApp Business setup, auto replies, lead collection, follow-up flows, broadcast planning, and form or landing page integrations.",
    },
    keywords,
  },
  packages: {
    path: "/packages",
    title: { ar: "باقات مافكس | سوشيال، متاجر، وبرمجيات", en: "Mavvix Packages | Social, Stores, and Software" },
    description: {
      ar: "قارن باقات السوشيال، المتاجر الإلكترونية، والبرمجيات مع الأسعار التي تبدأ من، المخرجات، الاستثناءات، والمتطلبات.",
      en: "Compare social media, e-commerce store, and software packages with starts-from pricing, deliverables, exclusions, and requirements.",
    },
    keywords,
  },
  portfolio: {
    path: "/portfolio",
    title: { ar: "نماذج تطبيقية توضيحية للأنظمة | مافكس", en: "Illustrative Software Implementation Briefs | Mavvix" },
    description: {
      ar: "نماذج أعمال قابلة للتخصيص توضح طريقة التفكير في المواقع، المتاجر، الأنظمة، السوشيال، وأتمتة واتساب بدون ادعاءات وهمية.",
      en: "Illustrative implementation briefs—not customer case studies—showing common workflows for websites, software, e-commerce and automation.",
    },
    keywords,
  },
  process: {
    path: "/process",
    title: { ar: "طريقة عمل مافكس | من الفكرة للإطلاق", en: "Mavvix Process | From Idea to Launch" },
    description: {
      ar: "طريقة عمل منظمة تبدأ بفهم الهدف وتحديد النطاق وتنتهي بإطلاق واضح ودعم حسب الاتفاق.",
      en: "A structured process that starts with the business goal and ends with a clear launch and agreed support.",
    },
    keywords,
  },
  faq: {
    path: "/faq",
    title: { ar: "أسئلة شائعة | مافكس للبرمجيات", en: "FAQ | Mavvix Software" },
    description: {
      ar: "إجابات واضحة عن الأسعار، الإعلانات، الردود، المتاجر، الدعم، التصوير، وضمان النتائج.",
      en: "Clear answers about pricing, ads, replies, stores, support, product photography, and result guarantees.",
    },
    keywords,
  },
  contact: {
    path: "/contact",
    title: { ar: "تواصل مع مافكس | ابدأ مشروعك الآن", en: "Contact Mavvix | Start Your Project" },
    description: {
      ar: "أرسل تفاصيل مشروعك أو تحدث معنا على واتساب لتحديد أنسب خطوة أو نطاق عمل واضح.",
      en: "Send your project details or talk to us on WhatsApp to define the right next step or a clear scope.",
    },
    keywords,
  },
  privacyPolicy: {
    path: "/privacy-policy",
    title: { ar: "سياسة الخصوصية | مافكس للبرمجيات", en: "Privacy Policy | Mavvix Software" },
    description: {
      ar: "كيف تستخدم مافكس بيانات نموذج التواصل للرد على استفسارات المشاريع فقط، بدون بيعها أو مشاركتها مع معلنين.",
      en: "How Mavvix uses contact form data only to respond to project inquiries, without selling it or sharing it with advertisers.",
    },
  },
  terms: {
    path: "/terms",
    title: { ar: "الشروط والأحكام | مافكس للبرمجيات", en: "Terms and Conditions | Mavvix Software" },
    description: {
      ar: "الشروط الأساسية للتعامل مع مافكس: النطاق، الأسعار، المواعيد، الرسوم الخارجية، والمسؤوليات.",
      en: "Core terms for working with Mavvix: scope, pricing, timelines, external fees, and responsibilities.",
    },
  },
  refundPolicy: {
    path: "/refund-policy",
    title: { ar: "سياسة الاسترداد | مافكس للبرمجيات", en: "Refund Policy | Mavvix Software" },
    description: {
      ar: "سياسة مافكس العامة للاسترداد: نطاق العمل، الخدمات المنفذة، الرسوم الخارجية، وكيفية مراجعة أي طلب.",
      en: "Mavvix's general refund policy covering scope, delivered work, third-party fees, and how refund requests are reviewed.",
    },
  },
};
