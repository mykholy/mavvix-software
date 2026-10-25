import type { Metadata } from "next";
import { BeforeWeStart } from "@/components/BeforeWeStart";
import { CompanyDetails } from "@/components/CompanyDetails";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageIntro";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";
import { getDictionary } from "@/data/dictionary";
import { seoEntries } from "@/data/seo";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { LocaleParams, resolveLocale } from "@/lib/route";

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, seoEntries.contact);
}

export default async function ContactPage({ params, searchParams }: { params: LocaleParams; searchParams?: Promise<{ service?: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const selectedSlug = (await searchParams)?.service ?? "";
  const serviceGroups: Record<string,string> = {
    "landing-pages":"landing","business-websites":"software","software-development":"software",
    "laravel-api":"software","ai-agent":"ai","lead-management":"crm",
    "booking-automation":"booking","business-automation":"software",
    "clinic-appointments-operations":"software","training-centers-management":"software",
    "maintenance-workshop-management":"software","field-service-work-orders":"software",
    "wholesale-distribution-operations":"software","ecommerce-order-operations":"store",
    "whatsapp-automation":"whatsapp","ecommerce-stores":"store","store-setup":"store",
    "social-media":"social"
  };
  const choice=serviceGroups[selectedSlug]??"";
  const options:Record<string,string> = locale==="ar"?{
    landing:"صفحة هبوط",software:"تطوير نظام أو موقع",whatsapp:"أتمتة واتساب",store:"متجر إلكتروني",social:"إدارة سوشيال ميديا",ai:"مساعد AI لخدمة العملاء",crm:"إدارة ومتابعة العملاء CRM",booking:"أتمتة الحجوزات"
  }:{landing:"Landing Page",software:"Software system or website",whatsapp:"WhatsApp Automation",store:"E-commerce store",social:"Social Media",ai:"AI Customer Support Assistant",crm:"CRM & Lead Follow-up",booking:"Booking Automation"};
  const initialService=options[choice]??"";

  return (
    <>
      <PageIntro title={dict.pages.contactTitle} text={dict.pages.contactText} eyebrow={dict.pages.eyebrows.contact} />
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <ContactForm locale={locale} initialService={initialService} />
          <aside className="space-y-4">
            <ContactBox title={dict.common.talkWhatsapp}>
              <TrackedWhatsAppLink locale={locale} intent="contact" source="contact_direct" className="font-bold text-[var(--ui-link)] hover:underline">
                {siteConfig.whatsappLabel}
              </TrackedWhatsAppLink>
            </ContactBox>
            {siteConfig.facebookUrl ? (
              <ContactBox title={locale === "ar" ? "فيسبوك" : "Facebook"} icon={<span className="text-base font-black" aria-hidden="true">f</span>}>
                <a href={siteConfig.facebookUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--ui-link)] hover:underline">
                  {siteConfig.facebookUrl}
                </a>
              </ContactBox>
            ) : null}
            <CompanyDetails locale={locale} />
          </aside>
        </div>
      </section>
      <BeforeWeStart locale={locale} />
    </>
  );
}

function ContactBox({ title, children, icon }: { title: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="brand-card p-6">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-[var(--ui-muted)]">
        {icon}
        {title}
      </div>
      <div className="break-words text-sm leading-7 text-[var(--ui-muted)]">{children}</div>
    </div>
  );
}
