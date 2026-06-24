import { Locale, WhatsAppIntent } from "@/lib/types";
import { siteConfig } from "@/lib/site";

export const whatsappMessages: Record<WhatsAppIntent, Record<Locale, string>> = {
  general: {
    ar: "مرحبًا مافكس، أريد بدء مشروع جديد وأحتاج لمعرفة أنسب خطوة.",
    en: "Hello Mavvix, I want to start a new project and need to know the best next step.",
  },
  social: {
    ar: "مرحبًا مافكس، مهتم بباقة إدارة السوشيال ميديا وأريد معرفة التفاصيل.",
    en: "Hello Mavvix, I am interested in a social media management package and want to know the details.",
  },
  store: {
    ar: "مرحبًا مافكس، مهتم بإنشاء متجر إلكتروني وأريد معرفة أنسب باقة لنشاطي.",
    en: "Hello Mavvix, I am interested in building an e-commerce store and want to know the best package for my business.",
  },
  software: {
    ar: "مرحبًا مافكس، لدي مشروع برمجي وأحتاج إلى نطاق واضح وعرض سعر.",
    en: "Hello Mavvix, I have a software project and need a clear scope and quotation.",
  },
  addons: {
    ar: "مرحبًا مافكس، أريد معرفة سعر خدمة إضافية مناسبة لمشروعي.",
    en: "Hello Mavvix, I want to ask about pricing for an add-on that fits my project.",
  },
  contact: {
    ar: "مرحبًا مافكس، أرسلت بيانات مشروعي وأريد المتابعة على واتساب.",
    en: "Hello Mavvix, I shared my project details and want to continue on WhatsApp.",
  },
};

export function getWhatsAppMessage(locale: Locale, intent: WhatsAppIntent): string {
  return whatsappMessages[intent][locale];
}

export function createWhatsAppHref(message: string): string {
  const number = siteConfig.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
