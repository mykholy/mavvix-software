import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";
import { getGulfMarket, gulfMarkets } from "@/data/gulf-markets";
import { localizePath } from "@/lib/i18n";
import { resolveLocale } from "@/lib/route";
import { getBreadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { locales } from "@/lib/types";

type MarketParams = Promise<{ locale: string; market: string }>;
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    gulfMarkets.map(({ slug }) => ({ locale, market: slug }))
  );
}

export async function generateMetadata({ params }: { params: MarketParams }): Promise<Metadata> {
  const { market: slug } = await params;
  const locale = await resolveLocale(params);
  const market = getGulfMarket(slug);
  if (!market) notFound();
  return buildMetadata(locale, {
    path: "/markets/" + slug,
    title: market.title,
    description: market.description,
  });
}

export default async function MarketDetail({ params }: { params: MarketParams }) {
  const { market: slug } = await params;
  const locale = await resolveLocale(params);
  const market = getGulfMarket(slug);
  if (!market) notFound();

  const ar = locale === "ar";
  const country = market.countryName[locale];
  const canonical = absoluteUrl("/" + locale + "/markets/" + slug);
  const related = gulfMarkets.filter((item) => item.slug !== slug);
  const breadcrumbs = [
    { name: ar ? "الرئيسية" : "Home", path: "/" },
    { name: ar ? "للشركات في الخليج" : "Gulf businesses", path: "/markets" },
    { name: country, path: "/markets/" + slug },
  ];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": canonical + "#service",
    name: market.title[locale],
    description: market.description[locale],
    serviceType: ar ? "تطوير أنظمة وأتمتة أعمال عن بُعد" : "Remote software development and business automation",
    url: canonical,
    inLanguage: ar ? "ar-EG" : "en",
    provider: { "@id": absoluteUrl("/") + "#organization", name: siteConfig.name },
    areaServed: { "@type": "Country", name: country, identifier: market.countryCode },
    availableChannel: { "@type": "ServiceChannel", serviceUrl: absoluteUrl("/" + locale + "/contact") },
  };
  // Questions are intentionally visible on the page. FAQ markup is not a promise of Google rich results.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: market.questions.map(({ question, answer }) => ({
      "@type": "Question", name: question[locale],
      acceptedAnswer: { "@type": "Answer", text: answer[locale] },
    })),
  };
  const whatsappMessage = ar
    ? "مرحبًا مافكس، لدي مشروع في " + country + " وأريد مناقشة تطوير نظام أو أتمتة. ممكن نتفق على نطاق أولي؟"
    : "Hello Mavvix, I have a project in " + country + " and want to discuss a software or automation scope.";

  return (
    <>
      <JsonLd id={"market-service-" + slug + "-" + locale} data={serviceSchema} />
      <JsonLd id={"market-breadcrumb-" + slug + "-" + locale} data={getBreadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd id={"market-questions-" + slug + "-" + locale} data={faqSchema} />
      <section className="brand-dark border-b border-white/10 bg-[#081320]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-300" aria-label={ar ? "مسار الصفحة" : "Breadcrumb"}>
            <Link href={localizePath(locale, "/")} className="hover:text-white">{ar ? "الرئيسية" : "Home"}</Link>
            <span aria-hidden="true">/</span>
            <Link href={localizePath(locale, "/markets")} className="hover:text-white">{ar ? "الخليج" : "Gulf"}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{country}</span>
          </nav>
          <p className="text-sm font-bold tracking-wide text-teal-300">{market.eyebrow[locale]}</p>
          <h1 className="mt-5 max-w-4xl text-3xl font-black leading-tight text-white sm:text-5xl">{market.headline[locale]}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200">{market.introduction[locale]}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TrackedWhatsAppLink
              locale={locale}
              intent="software"
              source={"organic_market_" + slug}
              message={whatsappMessage}
              className="inline-flex min-h-12 items-center rounded-xl bg-teal-300 px-6 py-3 font-bold text-slate-950 hover:bg-teal-200"
            >
              {ar ? "ناقش مشروعك على واتساب" : "Discuss your project on WhatsApp"}
            </TrackedWhatsAppLink>
            <Link href={localizePath(locale, "/contact?service=software-development")} className="inline-flex min-h-12 items-center rounded-xl border border-white/30 px-6 py-3 font-semibold text-white hover:border-teal-300">
              {ar ? "أرسل تفاصيل المشروع" : "Send your requirements"}
            </Link>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300">{market.workingModel[locale]}</p>
        </div>
      </section>
      <section className="section-pad brand-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="brand-eyebrow">{ar ? "قبل ما تطلب عرض سعر" : "Before requesting a quote"}</p>
          <h2 className="brand-heading mt-3">{ar ? "أسئلة تساعدنا نفهم المشكلة الفعلية" : "Questions that reveal the real workflow problem"}</h2>
          <ul className="mt-7 grid gap-4 md:grid-cols-3">
            {market.buyingQuestions[locale].map((question) => (
              <li key={question} className="brand-card p-5 text-sm leading-7">{question}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="brand-eyebrow">{ar ? "مجالات التنفيذ" : "Where we can help"}</p>
          <h2 className="brand-heading mt-3">{ar ? "نختار الحل حسب رحلة العميل، مش حسب اسم التقنية" : "Build around the customer journey, not a technology label"}</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {market.priorities.map((item) => (
              <article key={item.title.en} className="brand-card p-6">
                <h3 className="text-lg font-bold">{item.title[locale]}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--ui-muted)]">{item.explanation[locale]}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
            <Link className="text-[var(--ui-link)] hover:underline" href={localizePath(locale, "/services/software-development")}>{ar ? "تطوير أنظمة Laravel" : "Laravel software development"}</Link>
            <Link className="text-[var(--ui-link)] hover:underline" href={localizePath(locale, "/services/whatsapp-automation")}>{ar ? "أتمتة واتساب" : "WhatsApp automation"}</Link>
            <Link className="text-[var(--ui-link)] hover:underline" href={localizePath(locale, "/partners")}>{ar ? "شراكات الوكالات" : "Agency partnerships"}</Link>
          </div>
        </div>
      </section>
      <section className="section-pad brand-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="brand-heading">{ar ? "من المشكلة لأول تسليم قابل للاختبار" : "From first problem to an acceptance-tested handover"}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {market.delivery[locale].map((step, index) => (
              <li key={step} className="brand-card flex gap-4 p-5">
                <span className="font-black text-[var(--ui-link)]">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-sm leading-7">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="brand-heading">{ar ? "أسئلة شائعة من أصحاب المشاريع" : "Questions business owners ask"}</h2>
          <div className="mt-8 space-y-4">
            {market.questions.map((item) => (
              <article className="brand-card p-6" key={item.question.en}>
                <h3 className="font-bold">{item.question[locale]}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--ui-muted)]">{item.answer[locale]}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 border-t border-[var(--card-border)] pt-7">
            <p className="mb-3 font-bold">{ar ? "استكشف سوقًا آخر" : "Explore another market"}</p>
            {related.map((item) => (
              <Link key={item.slug} className="me-5 text-[var(--ui-link)] hover:underline" href={localizePath(locale, "/markets/" + item.slug)}>
                {item.countryName[locale]}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
