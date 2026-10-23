import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { BeforeWeStart } from "@/components/BeforeWeStart";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { SectionHeader } from "@/components/SectionHeader";
import { getDictionary } from "@/data/dictionary";
import { servicePages } from "@/data/services";
import { serviceSeo } from "@/data/service-seo";
import { insights } from "@/data/insights";
import { serviceConversionBriefs } from "@/data/conversion-briefs";
import { ConversionDetail } from "@/components/ConversionDetail";
import { localizePath, text } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getServiceSchema } from "@/lib/schema";
import { locales } from "@/lib/types";
import { resolveLocale } from "@/lib/route";

type ServicePageParams = Promise<{ locale: string; service: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) => servicePages.map((service) => ({ locale, service: service.slug })));
}

export async function generateMetadata({ params }: { params: ServicePageParams }): Promise<Metadata> {
  const { service } = await params;
  const locale = await resolveLocale(params);
  const item=servicePages.find(x=>x.slug===service);
  if(!item)notFound();
  return buildMetadata(locale,{path:item.href,title:serviceSeo[service]?.title ?? item.title,description:serviceSeo[service]?.description ?? item.body});
}

export default async function ServiceDetailPage({ params }: { params: ServicePageParams }) {
  const { service: slug } = await params;
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const service = servicePages.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const homeLabel = locale === "ar" ? "الرئيسية" : "Home";
  const servicesLabel = locale === "ar" ? "الخدمات" : "Services";
  const serviceTitle = text(service.title, locale);
  const editorialMappings:Record<string,string> = {
    "whatsapp-automation-for-small-businesses":"whatsapp-automation",
    "landing-page-for-meta-ads-egypt":"landing-pages",
    "crm-lead-follow-up-pipeline-small-team":"lead-management",
    "ai-customer-service-agent-knowledge-handoff":"ai-agent",
    "laravel-api-integration-acceptance-checklist":"laravel-api",
  };
  const relatedGuides=insights.filter(article=>(article.relatedService??editorialMappings[article.slug])===slug).slice(0,3);
  const breadcrumbs = [
    { name: homeLabel, path: "/" },
    { name: servicesLabel, path: "/services" },
    { name: serviceTitle, path: service.href },
  ];

  return (
    <>
      <JsonLd id={`mavvix-service-breadcrumb-${service.slug}-${locale}`} data={getBreadcrumbSchema(locale, breadcrumbs)} />
      <JsonLd id={`mavvix-service-schema-${service.slug}-${locale}`} data={getServiceSchema(locale, service)} />
      <PageIntro
        eyebrow={text(service.eyebrow, locale)}
        title={text(service.headline, locale)}
        text={text(service.body, locale)}
        locale={locale}
        breadcrumbs={[
          { label: homeLabel, href: "/" },
          { label: servicesLabel, href: "/services" },
          { label: serviceTitle },
        ]}
      />
      {serviceConversionBriefs[slug] ? <ConversionDetail locale={locale} slug={slug} kind="service" brief={serviceConversionBriefs[slug]} /> : null}
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeader title={dict.serviceDetail.suitedFor} />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {text(service.suitedFor, locale).map((item) => (
                <div key={item} className="brand-card p-4 text-sm font-semibold">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader title={dict.serviceDetail.whatIncluded} />
            <ul className="mt-6 space-y-3">
              {text(service.includes, locale).map((item) => (
                <li key={item} className="brand-card flex gap-3 p-4 text-sm">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal-300" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {service.technologies ? (
        <section className="section-pad bg-surface-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title={dict.serviceDetail.technologiesTitle}
              text={dict.serviceDetail.technologiesText}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {service.technologies.map((technology) => (
                <span key={technology} className="rounded-full border border-[var(--card-border)] bg-[var(--card)] px-4 py-2 text-sm font-bold text-[var(--foreground)]">
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {service.notes ? (
        <section className="section-pad bg-surface-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader title={dict.serviceDetail.importantNotes} />
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {text(service.notes, locale).map((note) => (
                <div key={note} className="brand-card p-5 text-sm leading-7">
                  {note}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {relatedGuides.length ? <section className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="brand-eyebrow">{locale==="ar"?"قبل ما تاخد قرارك":"Before making the decision"}</p>
          <h2 className="brand-heading mt-4">{locale==="ar"?"اقرأ المشكلة وشوف إزاي نحلها في شغلك":"See the problem, then the practical fix"}</h2>
          <p className="brand-body mt-3 max-w-3xl">{locale==="ar"?"أدلة عملية عن الأخطاء اللي بتكلّف الشركات وقت وطلبات، والخطوات اللي لازم تختبرها قبل شراء نظام جديد.":"Practical guides on costly workflow gaps, real-world acceptance tests and what to fix before buying another system."}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedGuides.map(article=><Link key={article.slug} href={localizePath(locale,"/insights/"+article.slug)} className="brand-card group flex flex-col p-6 transition hover:border-blue-500">
              <span className="text-xs font-bold text-[var(--ui-link)]">{article.category[locale]}</span>
              <h3 className="mt-3 text-lg font-black leading-8 text-[var(--foreground)]">{article.title[locale]}</h3>
              <p className="brand-body mt-3 flex-1 text-sm">{article.description[locale]}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)]">{locale==="ar"?"اعرف خطوات الحل":"Explore the approach"}<ArrowUpRight size={16}/></span>
            </Link>)}
          </div>
        </div>
      </section> : null}

      <BeforeWeStart locale={locale} />

      <section className="bg-surface-primary pb-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <Link href={localizePath(locale, "/packages")} className="brand-button-outline">
            {dict.common.viewPackages}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <CTASection locale={locale} intent={service.whatsappIntent} />
    </>
  );
}
