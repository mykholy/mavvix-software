import { NavItem } from "@/lib/types";

export const navItems: NavItem[] = [
  { href: "/", label: { ar: "الرئيسية", en: "Home" } },
  { href: "/services", label: { ar: "الخدمات", en: "Services" } },
  { href: "/partners", label: { ar: "شراكات الوكالات", en: "Agency Partners" } },
  { href: "/packages", label: { ar: "الباقات", en: "Packages" } },
  { href: "/portfolio", label: { ar: "نماذج العمل", en: "Portfolio" } },
  { href: "/about", label: { ar: "عن مافكس", en: "About" } },
  { href: "/contact", label: { ar: "تواصل", en: "Contact" } },
];

export const footerPageLinks: NavItem[] = [
  ...navItems,
  { href: "/process", label: { ar: "طريقة العمل", en: "Process" } },
  { href: "/faq", label: { ar: "الأسئلة الشائعة", en: "FAQ" } },
  { href: "/privacy-policy", label: { ar: "سياسة الخصوصية", en: "Privacy Policy" } },
  { href: "/terms", label: { ar: "الشروط والأحكام", en: "Terms" } },
  { href: "/refund-policy", label: { ar: "سياسة الاسترداد", en: "Refund Policy" } },
];
