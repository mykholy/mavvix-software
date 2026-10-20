import Image from "next/image";
import Link from "next/link";
import { footerPageLinks } from "@/data/navigation";
import { services } from "@/data/services";
import { getDictionary } from "@/data/dictionary";
import { localizePath, text } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

export function Footer({locale}:{locale:Locale}) {
 const dict=getDictionary(locale);
 return <footer className="brand-dark border-t border-white/10 bg-[#061221]">
  <div className="mx-auto grid max-w-7xl gap-9 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr] lg:px-8">
   <div>
    <Link href={localizePath(locale,"/")} className="flex items-center gap-3">
      <Image src="/brand/icon-192.png" alt="" width={50} height={50} className="size-12 rounded-xl"/>
      <span className="flex flex-col leading-none"><span className="text-xl font-black text-white">Mavvix</span><span className="mt-1 text-xs font-bold tracking-widest text-blue-100">SOFTWARE</span></span>
    </Link>
    <p className="mt-5 max-w-xs text-sm leading-8 text-slate-300">{dict.footer.summary}</p>
    <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-cyan-300">SOFTWARE TODAY. A SMARTER TOMORROW.</p>
   </div>
   <Column title={dict.footer.pages}>{footerPageLinks.filter((_,i)=>i<9).map(item=><Link key={item.href} href={localizePath(locale,item.href)} className="footer-link">{text(item.label,locale)}</Link>)}</Column>
   <Column title={dict.footer.services}>{services.filter(x=>["software-development","ecommerce-stores","whatsapp-automation","business-automation"].includes(x.slug)).map(item=><Link key={item.slug} href={localizePath(locale,item.href)} className="footer-link">{text(item.title,locale)}</Link>)}<Link href={localizePath(locale,"/offers")} className="footer-link">{locale==="ar"?"صفحات هبوط وباقات التنفيذ":"Landing pages & quick-start packages"}</Link></Column>
   <Column title={dict.footer.contact}>
    <a href={"mailto:"+siteConfig.email} className="footer-link">{siteConfig.email}</a>
    <a href={siteConfig.telHref} dir="ltr" className="footer-link">{siteConfig.phoneInternational}</a>
    <span className="text-xs leading-6 text-slate-400">{siteConfig.address[locale]}</span>
    {siteConfig.facebookUrl?<a href={siteConfig.facebookUrl} target="_blank" rel="noopener noreferrer" className="footer-link">Facebook</a>:null}
    <TrackedWhatsAppLink locale={locale} intent="general" source="footer" className="footer-link">{dict.common.talkWhatsapp}</TrackedWhatsAppLink>
   </Column>
  </div>
  <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">© {new Date().getFullYear()} Mavvix Software. {dict.footer.rights}</div>
 </footer>;
}
function Column({title,children}:{title:string;children:React.ReactNode}) {
 return <div><h3 className="mb-5 text-sm font-bold text-white">{title}</h3><div className="flex flex-col gap-3 text-sm">{children}</div></div>;
}
