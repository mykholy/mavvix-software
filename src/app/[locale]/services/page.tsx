import type { Metadata } from "next";
import { BeforeWeStart } from "@/components/BeforeWeStart";
import { CTASection } from "@/components/CTASection";
import { PageIntro } from "@/components/PageIntro";
import { ServiceCard } from "@/components/ServiceCard";
import { getDictionary } from "@/data/dictionary";
import { seoEntries } from "@/data/seo";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.services);
}

export default async function ServicesPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  return (
    <>
      <PageIntro title={dict.pages.servicesTitle} text={dict.pages.servicesText} eyebrow={dict.pages.eyebrows.services} />
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} locale={locale} />
          ))}
        </div>
      </section>
      <BeforeWeStart locale={locale} />
      <CTASection locale={locale} />
    </>
  );
}
