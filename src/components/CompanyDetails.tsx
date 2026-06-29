import { Mail, MapPin, Phone } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { siteConfig } from "@/lib/site";
import { Locale } from "@/lib/types";

type CompanyDetailsProps = {
  locale: Locale;
};

export function CompanyDetails({ locale }: CompanyDetailsProps) {
  const dict = getDictionary(locale);
  const brandName = locale === "ar" ? siteConfig.nameAr : siteConfig.name;

  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.045] p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">{dict.common.companyDetails}</p>
      <h2 className="mt-2 text-xl font-black text-white">{brandName}</h2>
      <div className="mt-5 grid gap-3">
        <a href={siteConfig.telHref} className="group flex items-start gap-3 text-sm text-slate-300 hover:text-white">
          <Phone className="mt-0.5 size-4 shrink-0 text-teal-200" aria-hidden="true" />
          <span dir="ltr">{siteConfig.phone}</span>
        </a>
        <a href={`mailto:${siteConfig.email}`} className="group flex items-start gap-3 text-sm text-slate-300 hover:text-white">
          <Mail className="mt-0.5 size-4 shrink-0 text-teal-200" aria-hidden="true" />
          <span>{siteConfig.email}</span>
        </a>
        <a
          href={siteConfig.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start gap-3 text-sm leading-6 text-slate-300 hover:text-white"
        >
          <MapPin className="mt-1 size-4 shrink-0 text-teal-200" aria-hidden="true" />
          <span>{siteConfig.address[locale]}</span>
        </a>
      </div>
    </section>
  );
}
