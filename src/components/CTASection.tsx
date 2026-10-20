import { ArrowUpRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { getDictionary } from "@/data/dictionary";
import { localizePath } from "@/lib/i18n";
import type { Locale,WhatsAppIntent } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";
export function CTASection({locale,title,text,intent="general"}:{locale:Locale;title?:string;text?:string;intent?:WhatsAppIntent}) {
 const dict=getDictionary(locale);
 return <section className="brand-soft py-16"><div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
  <div className="brand-dark rounded-[1.7rem] bg-[linear-gradient(110deg,#07182c,#145183)] p-8 text-center sm:p-12">
    <p className="brand-eyebrow justify-center">{locale==="ar"?"اتخذ الخطوة التالية":"NEXT STEPS"}</p>
    <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">{title??dict.home.ctaTitle}</h2>
    <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">{text??dict.home.ctaText}</p>
    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
     <Link href={localizePath(locale,"/contact")} className="brand-button">{dict.common.quote}<ArrowUpRight size={17}/></Link>
     <TrackedWhatsAppLink locale={locale} intent={intent} source="cta_section" className="brand-button-outline"><MessageCircle size={18}/>{dict.common.talkWhatsapp}</TrackedWhatsAppLink>
    </div>
  </div>
 </div></section>;
}
