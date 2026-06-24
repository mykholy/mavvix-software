import type { Metadata } from "next";
import { AddOnCard } from "@/components/AddOnCard";
import { ComparisonTable } from "@/components/ComparisonTable";
import { CTASection } from "@/components/CTASection";
import { PackageCard } from "@/components/PackageCard";
import { PageIntro } from "@/components/PageIntro";
import { SectionHeader } from "@/components/SectionHeader";
import { addOns } from "@/data/addons";
import { getDictionary } from "@/data/dictionary";
import { packageGroups, pricingNote, timelineNote } from "@/data/packages";
import { seoEntries } from "@/data/seo";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.packages);
}

export default async function PackagesPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  return (
    <>
      <PageIntro title={dict.pages.packagesTitle} text={dict.pages.packagesText} eyebrow={dict.pages.eyebrows.packages} />
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-xl border border-teal-300/20 bg-teal-300/[0.06] p-5 text-sm leading-7 text-teal-50">
            <strong>{dict.packages.pricingNoteLabel}: </strong>
            {pricingNote[locale]}
            <br />
            {timelineNote[locale]}
          </div>

          <div className="space-y-16">
            {packageGroups.map((group) => (
              <section key={group.id} id={group.id} className="scroll-mt-28">
                <SectionHeader title={group.title[locale]} text={group.description[locale]} />
                <div className="mt-8 grid gap-5 lg:grid-cols-3">
                  {group.plans.map((plan) => (
                    <PackageCard key={plan.id} plan={plan} locale={locale} />
                  ))}
                </div>
                <div className="mt-8">
                  <ComparisonTable locale={locale} plans={group.plans} rows={group.comparisonRows} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title={dict.packages.addonsTitle} text={dict.packages.addonsText} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {addOns.map((addOn) => (
              <AddOnCard key={addOn.title.en} addOn={addOn} locale={locale} />
            ))}
          </div>
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
