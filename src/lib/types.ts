export const locales = ["ar", "en"] as const;

export type Locale = (typeof locales)[number];
export type Direction = "rtl" | "ltr";
export type Localized<T = string> = Record<Locale, T>;

export type WhatsAppIntent =
  | "general"
  | "social"
  | "store"
  | "software"
  | "addons"
  | "contact";

export type SeoKey =
  | "home"
  | "about"
  | "services"
  | "partners"
  | "insights"
  | "solutions"
  | "softwareDevelopment"
  | "ecommerceStores"
  | "socialMedia"
  | "whatsappAutomation"
  | "packages"
  | "portfolio"
  | "process"
  | "faq"
  | "contact"
  | "privacyPolicy"
  | "terms"
  | "refundPolicy";

export type SeoEntry = {
  title: Localized;
  description: Localized;
  path: string;
  keywords?: string[];
};

export type NavItem = {
  label: Localized;
  href: string;
};

export type Service = {
  slug: string;
  icon: string;
  title: Localized;
  shortDescription: Localized;
  outputs: Localized<string[]>;
  href: string;
  whatsappIntent: WhatsAppIntent;
};

export type ServicePage = Service & {
  eyebrow: Localized;
  headline: Localized;
  body: Localized;
  suitedFor: Localized<string[]>;
  includes: Localized<string[]>;
  notes?: Localized<string[]>;
  technologies?: string[];
};

export type PackagePlan = {
  id: string;
  title: Localized;
  price: Localized;
  description: Localized;
  isFeatured?: boolean;
  included: Localized<string[]>;
  excluded: Localized<string[]>;
  requiredFromClient: Localized<string[]>;
  timeline: Localized;
  whatsappIntent: WhatsAppIntent;
};

export type ComparisonRow = {
  label: Localized;
  values: Record<string, Localized>;
};

export type PackageGroup = {
  id: "social" | "stores" | "software";
  title: Localized;
  description: Localized;
  pricingNote?: Localized;
  plans: PackagePlan[];
  comparisonRows: ComparisonRow[];
};

export type AddOn = {
  title: Localized;
  description: Localized;
};

export type Industry = {
  title: Localized;
  description: Localized;
};

export type CaseModel = {
  id: string;
  category: "websites" | "ecommerce" | "saas" | "social" | "automation";
  title: Localized;
  serviceType: Localized;
  problem: Localized;
  solution: Localized;
  result: Localized;
  servicesUsed: Localized<string[]>;
};

export type FAQItem = {
  question: Localized;
  answer: Localized;
};

export type LegalDocument = {
  title: Localized;
  intro: Localized;
  sections: {
    title: Localized;
    body: Localized;
  }[];
};

export type ProcessStep = {
  title: Localized;
  description: Localized;
};
