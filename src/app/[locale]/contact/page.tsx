import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { BeforeWeStart } from "@/components/BeforeWeStart";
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

export default async function ContactPage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  return (
    <>
      <PageIntro title={dict.pages.contactTitle} text={dict.pages.contactText} eyebrow={dict.pages.eyebrows.contact} />
      <section className="section-pad bg-surface-secondary">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <ContactForm locale={locale} />
          <aside className="space-y-4">
            <ContactBox title={dict.common.talkWhatsapp}>
              <TrackedWhatsAppLink locale={locale} intent="contact" source="contact_direct" className="font-bold text-teal-200 hover:text-white">
                {siteConfig.whatsappLabel}
              </TrackedWhatsAppLink>
            </ContactBox>
            <ContactBox title={locale === "ar" ? "فيسبوك" : "Facebook"} icon={<span className="text-base font-black" aria-hidden="true">f</span>}>
              <a href={siteConfig.facebookUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-teal-200 hover:text-white">
                {siteConfig.facebookUrl}
              </a>
            </ContactBox>
            <ContactBox title={dict.common.phone} icon={<Phone className="size-5" aria-hidden="true" />}>
              <span className="font-bold text-white">{siteConfig.phone}</span>
            </ContactBox>
            <ContactBox title={dict.common.email} icon={<Mail className="size-5" aria-hidden="true" />}>
              <span className="font-bold text-white">{siteConfig.email}</span>
            </ContactBox>
          </aside>
        </div>
      </section>
      <BeforeWeStart locale={locale} />
    </>
  );
}

function ContactBox({ title, children, icon }: { title: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.045] p-5">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-slate-400">
        {icon}
        {title}
      </div>
      <div className="break-words text-sm leading-7 text-slate-300">{children}</div>
    </div>
  );
}
