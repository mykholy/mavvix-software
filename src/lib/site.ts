import { Locale } from "@/lib/types";

const defaultSiteUrl = "https://mavvix.com";
// TODO: Set NEXT_PUBLIC_FACEBOOK_URL when the company's official Facebook page is confirmed.
const facebookUrl = process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() || undefined;

function resolveSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  try {
    const parsedUrl = new URL(configuredUrl ?? defaultSiteUrl);
    const isLocalUrl = ["localhost", "127.0.0.1", "::1"].includes(parsedUrl.hostname);

    if (process.env.NODE_ENV === "production" && isLocalUrl) {
      return defaultSiteUrl;
    }

    return parsedUrl.origin;
  } catch {
    return defaultSiteUrl;
  }
}

export const siteConfig = {
  name: "Mavvix Software",
  nameAr: "مافكس للبرمجيات",
  url: resolveSiteUrl(),
  defaultTitle: {
    ar: "مافكس للبرمجيات | تطوير أنظمة ومواقع للشركات",
    en: "Mavvix Software | Web Systems and Digital Solutions",
  } satisfies Record<Locale, string>,
  titleTemplate: "%s | Mavvix Software",
  defaultDescription: {
    ar: "مافكس للبرمجيات تطور أنظمة ويب ومواقع ومتاجر إلكترونية وتساعد الشركات في الأتمتة والتحول الرقمي بخطوات واضحة قابلة للقياس.",
    en: "Mavvix Software builds web systems, websites, e-commerce stores, and business automation with clear, measurable delivery.",
  } satisfies Record<Locale, string>,
  defaultKeywords: [
    "مافكس للبرمجيات",
    "شركة برمجيات في مصر",
    "تطوير أنظمة ويب",
    "تطوير مواقع للشركات",
    "تطوير SaaS",
    "تطوير Laravel",
    "تطوير Backend",
    "إنشاء متجر إلكتروني",
    "تطوير CRM",
    "أتمتة واتساب",
    "WhatsApp Automation",
    "Business Automation",
  ],
  businessServices: [
    { ar: "تطوير أنظمة ويب", en: "Web systems development" },
    { ar: "تطوير مواقع الشركات", en: "Business website development" },
    { ar: "تطوير متاجر إلكترونية", en: "E-commerce development" },
    { ar: "منصات SaaS ولوحات التحكم", en: "SaaS platforms and dashboards" },
    { ar: "أتمتة واتساب", en: "WhatsApp automation" },
    { ar: "أتمتة العمليات التجارية", en: "Business automation" },
  ] satisfies Record<Locale, string>[],
  defaultOgImagePath: "/opengraph-image",
  logoPath: "/brand/icon-192.png",
  supportedLocales: ["ar", "en"] as const,
  defaultRobots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large" as const,
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "201062015302",
  socialLinks: {
    facebook: facebookUrl,
  },
  facebookUrl,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@mavvix.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "01062015302",
  phoneInternational: "+201062015302",
  telHref: "tel:+201062015302",
  whatsappLabel: process.env.NEXT_PUBLIC_WHATSAPP_LABEL ?? "01062015302",
  address: {
    ar: "28 شارع مكرم عبيد، مدينة نصر، القاهرة، مصر",
    en: "28 Makram Ebeid Street, Nasr City, Cairo, Egypt",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=28%20Makram%20Ebeid%20Street%2C%20Nasr%20City%2C%20Cairo%2C%20Egypt",
};

export function absoluteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, `${siteConfig.url}/`).toString();
}
