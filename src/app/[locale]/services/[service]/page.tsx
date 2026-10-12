import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { BeforeWeStart } from "@/components/BeforeWeStart";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { SectionHeader } from "@/components/SectionHeader";
import { getDictionary } from "@/data/dictionary";
import { seoEntries } from "@/data/seo";
import { servicePages } from "@/data/services";
import { localizePath, text } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getServiceSchema } from "@/lib/schema";
import { locales, SeoEntry, SeoKey } from "@/lib/types";
import { resolveLocale } from "@/lib/route";

type ServicePageParams = Promise<{ locale: string; service: string }>;

const serviceSeoKey: Record<string, SeoKey> = {
  "software-development": "softwareDevelopment",
  "ecommerce-stores": "ecommerceStores",
  "social-media": "socialMedia",
  "whatsapp-automation": "whatsappAutomation",
};

export function generateStaticParams() {
  return locales.flatMap((locale) => servicePages.map((service) => ({ locale, service: service.slug })));
}

export async function generateMetadata({ params }: { params: ServicePageParams }): Promise<Metadata> {
  const { service } = await params;
  const locale = await resolveLocale(params);
  const seoKey = serviceSeoKey[service];
  if (!seoKey) {
    return buildMetadata(locale, seoEntries.services);
  }
  return buildMetadata(locale, seoEntries[seoKey] as SeoEntry);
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
      <section className="bg-surface-primary pt-9 pb-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1b2c] lg:grid-cols-[0.95fr_1.05fr]">
            <div className="p-6 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-widest text-teal-300">{locale === "ar" ? "نبدأ بفهم سير العمل" : "Start with the operational workflow"}</p>
              <h2 className="mt-4 text-2xl font-black leading-snug text-white">{locale === "ar" ? "الحل الصح مش بالضرورة نظام أكبر" : "A better outcome doesn't always mean more software"}</h2>
              <p className="mt-4 text-sm leading-8 text-slate-300">{locale === "ar" ? "نراجع الأدوات الحالية ومسار البيانات ونحدد ما إذا كانت المشكلة تحتاج تهيئة أو تكامل أو تطويرًا مخصصًا. القرارات دي بتتحدد في نطاق العمل." : "We examine current tools and data handoffs before recommending configuration, integration or custom development. The right option is defined in the project scope."}</p>
            </div>
            <Image src="/visuals/operations-map.svg" alt={locale === "ar" ? "تصميم توضيحي لمراحل استقبال العملية ومعالجتها وتسليمها" : "Concept diagram showing intake, processing and handover"} width={1200} height={720} sizes="(max-width: 1024px) 100vw, 55vw" className="h-auto w-full"/>
          </div>
        </div>
      </section>
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeader title={dict.serviceDetail.suitedFor} />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {text(service.suitedFor, locale).map((item) => (
                <div key={item} className="rounded-xl border border-white/10 bg-white/[0.045] p-4 text-sm font-bold text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader title={dict.serviceDetail.whatIncluded} />
            <ul className="mt-6 space-y-3">
              {text(service.includes, locale).map((item) => (
                <li key={item} className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.045] p-4 text-sm text-slate-200">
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
                <span key={technology} className="rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-sm font-bold text-slate-200">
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
                <div key={note} className="rounded-xl border border-teal-300/20 bg-teal-300/[0.06] p-5 text-sm leading-7 text-teal-50">
                  {note}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <BeforeWeStart locale={locale} />

      <section className="bg-surface-primary pb-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <Link href={localizePath(locale, "/packages")} className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-4 text-sm font-bold text-white hover:bg-white/[0.06]">
            {dict.common.viewPackages}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <CTASection locale={locale} intent={service.whatsappIntent} />
    </>
  );
}
