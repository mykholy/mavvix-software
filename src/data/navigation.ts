import { NavItem } from "@/lib/types";

export const navItems: NavItem[] = [
  { href: "/", label: { ar: "الرئيسية", en: "Home" } },
  { href: "/services", label: { ar: "الخدمات", en: "Services" } },
  { href: "/solutions", label: { ar: "الأنظمة", en: "Solutions" } },
  { href: "/portfolio", label: { ar: "نماذج الحلول", en: "Examples" } },
  { href: "/insights", label: { ar: "المقالات", en: "Insights" } },
  { href: "/partners", label: { ar: "الشركاء", en: "Partners" } },
  { href: "/offers", label: { ar: "عروض التنفيذ", en: "Quick offers" } },
  { href: "/packages", label: { ar: "الباقات", en: "Packages" } },
  { href: "/contact", label: { ar: "تواصل", en: "Contact" } },
];

export const footerPageLinks: NavItem[] = [
  ...navItems,
  { href: "/demos/lead-flow", label: { ar: "رحلة متابعة الاستفسارات", en: "Lead follow-up workflow" } },
  { href: "/about", label: { ar: "عن مافكس", en: "About" } },
  { href: "/process", label: { ar: "طريقة العمل", en: "Process" } },
  { href: "/faq", label: { ar: "الأسئلة الشائعة", en: "FAQ" } },
  { href: "/privacy-policy", label: { ar: "سياسة الخصوصية", en: "Privacy Policy" } },
  { href: "/terms", label: { ar: "الشروط والأحكام", en: "Terms" } },
  { href: "/refund-policy", label: { ar: "سياسة الاسترداد", en: "Refund Policy" } },
];
