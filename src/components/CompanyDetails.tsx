import { Mail, MapPin, Phone } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/types";
export function CompanyDetails({locale}:{locale:Locale}) {
 const dict=getDictionary(locale);
 return <section className="brand-card p-6"><p className="brand-eyebrow">{dict.common.companyDetails}</p><h2 className="mt-4 text-xl font-black">{locale==="ar"?siteConfig.nameAr:siteConfig.name}</h2>
  <div className="mt-5 grid gap-4">
   <a href={siteConfig.telHref} className="flex items-start gap-3 text-sm text-[var(--ui-muted)] hover:text-[var(--ui-link)]"><Phone size={17} className="mt-0.5 shrink-0 text-blue-600"/><span dir="ltr">{siteConfig.phoneInternational}</span></a>
   <a href={"mailto:"+siteConfig.email} className="flex items-start gap-3 break-all text-sm text-[var(--ui-muted)] hover:text-[var(--ui-link)]"><Mail size={17} className="mt-0.5 shrink-0 text-blue-600"/>{siteConfig.email}</a>
   <a href={siteConfig.mapUrl} rel="noopener noreferrer" target="_blank" className="flex items-start gap-3 text-sm leading-7 text-[var(--ui-muted)] hover:text-[var(--ui-link)]"><MapPin size={17} className="mt-1 shrink-0 text-blue-600"/>{siteConfig.address[locale]}</a>
  </div>
 </section>;
}
