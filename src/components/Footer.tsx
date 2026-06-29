import Link from "next/link";
import { footerPageLinks } from "@/data/navigation";
import { services } from "@/data/services";
import { getDictionary } from "@/data/dictionary";
import { localizePath, text } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { Locale } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

type FooterProps = {
  locale: Locale;
};

export function Footer({ locale }: FooterProps) {
  const dict = getDictionary(locale);
  const brandName = locale === "ar" ? siteConfig.nameAr : siteConfig.name;
  const brandDescriptor = locale === "ar" ? "أنظمة ومواقع ومتاجر" : "Systems + Websites + Stores";

  return (
    <footer className="border-t border-white/10 bg-[#05070d]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-teal-400 text-sm font-black text-white">
              M
            </span>
            <div>
              <p className="font-bold text-white">{brandName}</p>
              <p className="text-xs font-semibold text-slate-500">{brandDescriptor}</p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-7 text-slate-400">{dict.footer.summary}</p>
        </div>

        <FooterColumn title={dict.footer.pages}>
          {footerPageLinks.map((item) => (
            <Link key={item.href} href={localizePath(locale, item.href)} className="footer-link">
              {text(item.label, locale)}
            </Link>
          ))}
        </FooterColumn>

        <FooterColumn title={dict.footer.services}>
          {services.slice(0, 6).map((service) => (
            <Link key={service.slug} href={localizePath(locale, service.href)} className="footer-link">
              {text(service.title, locale)}
            </Link>
          ))}
        </FooterColumn>

        <FooterColumn title={dict.footer.contact}>
          <a href={`mailto:${siteConfig.email}`} className="footer-link">
            {siteConfig.email}
          </a>
          <a href={siteConfig.telHref} className="footer-link" dir="ltr">
            {siteConfig.phone}
          </a>
          <a href={siteConfig.mapUrl} className="footer-link" target="_blank" rel="noopener noreferrer">
            {siteConfig.address[locale]}
          </a>
          {siteConfig.facebookUrl ? (
            <a href={siteConfig.facebookUrl} className="footer-link" target="_blank" rel="noopener noreferrer">
              {locale === "ar" ? "فيسبوك" : "Facebook"}
            </a>
          ) : null}
          <TrackedWhatsAppLink locale={locale} intent="general" source="footer" className="footer-link">
            {locale === "ar" ? "واتساب" : "WhatsApp"}: {siteConfig.whatsappLabel}
          </TrackedWhatsAppLink>
        </FooterColumn>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} {brandName}. {dict.footer.rights}
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-bold text-white">{title}</h3>
      <div className="flex flex-col gap-2 text-sm">{children}</div>
    </div>
  );
}
