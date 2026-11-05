import Image from "next/image";
import Link from "next/link";
import { footerPageLinks } from "@/data/navigation";
import { services } from "@/data/services";
import { getDictionary } from "@/data/dictionary";
import { localizePath, text } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";
import { AnalyticsPreferences } from "@/components/AnalyticsPreferences";

export function Footer({locale}:{locale:Locale}) {
 const dict=getDictionary(locale);
 return <footer className="brand-dark border-t border-white/10 bg-[#061221]">
  <div className="mx-auto grid max-w-7xl gap-9 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr] lg:px-8">
   <div>
    <Link href={localizePath(locale,"/")} aria-label={locale === "ar" ? "مافكس للبرمجيات - الرئيسية" : "Mavvix Software - Home"} className="flex items-center gap-3">
      <Image src="/brand/logo-dark.png" alt="" width={260} height={64} className="h-auto w-[210px] sm:w-[235px]"/>
    </Link>
    <p className="mt-5 max-w-xs text-sm leading-8 text-slate-300">{dict.footer.summary}</p>
    <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-cyan-300">SOFTWARE TODAY. A SMARTER TOMORROW.</p>
   </div>
   <Column title={dict.footer.pages}>{footerPageLinks.filter((_,i)=>i<9).map(item=><Link key={item.href} href={localizePath(locale,item.href)} className="footer-link">{text(item.label,locale)}</Link>)}</Column>
   <Column title={dict.footer.services}>{services.filter(x=>["software-development","ecommerce-stores","whatsapp-automation","business-automation"].includes(x.slug)).map(item=><Link key={item.slug} href={localizePath(locale,item.href)} className="footer-link">{text(item.title,locale)}</Link>)}<Link href={localizePath(locale,"/offers")} className="footer-link">{locale==="ar"?"صفحات هبوط وباقات التنفيذ":"Landing pages & quick-start packages"}</Link><Link href={localizePath(locale,"/markets")} className="footer-link">{locale==="ar"?"حلول للشركات في السعودية والإمارات":"Saudi & UAE software services"}</Link></Column>
   <Column title={dict.footer.contact}>
    <a href={"mailto:"+siteConfig.email} className="footer-link">{siteConfig.email}</a>
    <a href={siteConfig.telHref} dir="ltr" className="footer-link">{siteConfig.phoneInternational}</a>
    <span className="text-xs leading-6 text-slate-400">{siteConfig.address[locale]}</span>
    {siteConfig.facebookUrl?<a href={siteConfig.facebookUrl} target="_blank" rel="noopener noreferrer" className="footer-link">Facebook</a>:null}
    <TrackedWhatsAppLink locale={locale} intent="general" source="footer" className="footer-link">{dict.common.talkWhatsapp}</TrackedWhatsAppLink>
    <Link href="/feed.xml" className="footer-link">{locale==="ar"?"اشترك في تحديثات المقالات RSS":"Articles RSS feed"}</Link>
    <AnalyticsPreferences locale={locale} />
   </Column>
  </div>
  <div className="border-t border-white/10 px-4 py-5 text-xs text-slate-400">
   <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 lg:flex-row">
    <p className="text-center">© {new Date().getFullYear()} Mavvix Software. {dict.footer.rights}</p>
    <nav aria-label={locale === "ar" ? "المعلومات والسياسات" : "Information and policies"} className="flex flex-wrap justify-center gap-x-4 gap-y-2">
     {footerPageLinks.slice(9).map(item=><Link key={item.href} href={localizePath(locale,item.href)} className="footer-link text-xs">{text(item.label,locale)}</Link>)}
    </nav>
   </div>
  </div>
 </footer>;
}
function Column({title,children}:{title:string;children:React.ReactNode}) {
 return <div><h3 className="mb-5 text-sm font-bold text-white">{title}</h3><div className="flex flex-col gap-3 text-sm">{children}</div></div>;
}
