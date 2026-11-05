import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { gulfMarkets } from "@/data/gulf-markets";
import { localizePath } from "@/lib/i18n";
import { resolveLocale, type LocaleParams } from "@/lib/route";
import { getBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, {
    path: "/markets",
    title: {
      ar: "حلول برمجية وأتمتة أعمال عن بُعد للسعودية والإمارات | مافكس",
      en: "Remote Software & Automation for Saudi and UAE Businesses | Mavvix",
    },
    description: {
      ar: "من مصر إلى الشركات السعودية والإماراتية: تطوير Laravel، صفحات خدمات، تكامل المتاجر وCRM، وأتمتة واتساب بنطاق واضح.",
      en: "Scope remote Laravel, CRM, e-commerce, bilingual websites and WhatsApp automation with Mavvix for businesses in Saudi Arabia and the UAE.",
    },
  });
}

export default async function GulfMarketsIndex({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const ar = locale === "ar";
  return (
    <>
      <JsonLd id={"gulf-breadcrumb-" + locale} data={getBreadcrumbSchema(locale, [
        { name: ar ? "الرئيسية" : "Home", path: "/" },
        { name: ar ? "خدمات الخليج عن بُعد" : "Gulf businesses", path: "/markets" },
      ])} />
      <section className="brand-dark bg-[#081320]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <nav className="mb-8 text-sm text-slate-300" aria-label={ar ? "مسار الصفحة" : "Breadcrumb"}>
            <Link className="hover:text-white" href={localizePath(locale, "/")}>{ar ? "الرئيسية" : "Home"}</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{ar ? "الخليج" : "Gulf"}</span>
          </nav>
          <p className="font-bold text-teal-300">{ar ? "خدمات رقمية للشركات · السعودية والإمارات" : "Remote digital delivery · Saudi Arabia and UAE"}</p>
          <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight text-white sm:text-5xl">
            {ar ? "تطوير برمجيات وأنظمة أعمال للشركات في الخليج" : "Software and automation for Gulf business workflows"}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200">
            {ar
              ? "نساعد الشركات على ربط موقعها أو متجرها بفريق المبيعات والعمليات: صفحات واضحة، إدارة الاستفسارات، تكاملات API وأنظمة Laravel. نعمل عن بُعد من مصر، ونحدد نطاق المشروع والصلاحيات والمخرجات قبل أي التزام."
              : "Mavvix helps businesses connect their sites, stores and customer inquiries to accountable sales and operations workflows. We deliver remotely from Egypt and agree on scope, access, timing and acceptance criteria before implementation."}
          </p>
          <Link href={localizePath(locale, "/contact")} className="mt-7 inline-flex rounded-xl bg-teal-300 px-6 py-3 font-bold text-slate-950 hover:bg-teal-200">
            {ar ? "ناقش متطلبات مشروعك" : "Discuss your requirements"}
          </Link>
        </div>
      </section>
      <section className="section-pad brand-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="brand-heading">{ar ? "اختر السوق وحدد المشكلة التي تريد حلها" : "Choose a market and a business problem to solve"}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--ui-muted)]">
            {ar
              ? "المحتوى يشرح اختلاف سيناريوهات التنفيذ، وليس وعدًا بمكتب محلي أو نتيجة تسويقية مضمونة."
              : "These guides explain different delivery scenarios; they do not imply a local office or guarantee search traffic or leads."}
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {gulfMarkets.map((market) => (
              <article className="brand-card flex flex-col p-7" key={market.slug}>
                <p className="brand-eyebrow">{market.countryName[locale]}</p>
                <h3 className="mt-3 text-xl font-black">{market.headline[locale]}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-[var(--ui-muted)]">{market.description[locale]}</p>
                <Link className="mt-6 font-bold text-[var(--ui-link)] hover:underline" href={localizePath(locale, "/markets/" + market.slug)}>
                  {ar ? "اقرأ دليل السوق" : "Explore this market"}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="brand-heading">{ar ? "بداية عملية لا تعتمد على الوعود" : "A scoped start, not a sales guarantee"}</h2>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-[var(--ui-muted)]">
            {ar
              ? "أرسل رابط موقعك أو متجرك، والأداة المستخدمة حاليًا، ومثالًا على استفسار أو طلب يتعطل. نراجع إمكانية التطوير أو الربط بدل بيع نظام أكبر من احتياجك. يتم تحديد الأسعار والجدول بعد فهم النطاق."
              : "Share your website or store, the tools your team currently uses and one broken customer journey. We assess whether an integration, a focused landing page or a small Laravel workflow is the right solution, then scope the work."}
          </p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold">
            <Link className="text-[var(--ui-link)] hover:underline" href={localizePath(locale, "/services/software-development")}>{ar ? "تطوير البرمجيات" : "Software engineering"}</Link>
            <Link className="text-[var(--ui-link)] hover:underline" href={localizePath(locale, "/services/whatsapp-automation")}>{ar ? "أتمتة واتساب" : "WhatsApp automation"}</Link>
            <Link className="text-[var(--ui-link)] hover:underline" href={localizePath(locale, "/partners")}>{ar ? "شراكات Backend" : "Backend partnerships"}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
