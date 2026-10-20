import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageCircle, ShieldCheck, Timer } from "lucide-react";
import { getBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { buildMetadata } from "@/lib/seo";
import { localizePath } from "@/lib/i18n";
import { LocaleParams, resolveLocale } from "@/lib/route";
import { createWhatsAppHref } from "@/lib/whatsapp";
import { quickOffers } from "@/data/quick-offers";

export async function generateMetadata({params}:{params:LocaleParams}):Promise<Metadata>{
 const locale=await resolveLocale(params);
 return buildMetadata(locale,{
  path:"/offers",
  title:{ar:"باقات صفحات هبوط وتكاملات Laravel وأتمتة للشركات | مافكس",en:"Landing Pages, Lead Workflows & Laravel Packages | Mavvix"},
  description:{ar:"باقات مافكس تبدأ من 3900 جنيه لصفحات الهبوط، وتشمل حلول متابعة الاستفسارات وLaravel Pilot. قارن المخرجات والتكلفة المبدئية والاستثناءات قبل التنفيذ.",en:"Compare clearly scoped landing page, lead intake and Laravel pilot packages. Transparent starting prices, scope exclusions and timelines."},
  keywords:["صفحات هبوط مصر","باقات landing page","تصميم صفحة هبوط","تنظيم بيانات العملاء","Laravel API development"],
 });
}

export default async function QuickOffersPage({params}:{params:LocaleParams}){
 const locale=await resolveLocale(params);const ar=locale==="ar";
 return <>
  <JsonLd id={"quick-offers-breadcrumb-"+locale} data={getBreadcrumbSchema(locale,[{name:ar?"الرئيسية":"Home",path:"/"},{name:ar?"باقات التنفيذ":"Quick offers",path:"/offers"}])}/>
  <PageIntro eyebrow={ar?"باقات محددة النطاق":"Scoped packages"} title={ar?"حلول تبدأ صغيرة... وتكبر مع مشروعك.":"A practical starting point for your next project."} text={ar?"اختار الباقة الأقرب لاحتياجك. بنوضح لك المخرجات والاستثناءات ومدة التنفيذ قبل التعاقد، والسعر النهائي حسب المتطلبات المؤكدة.":"Compare deliverables, exclusions and indicative pricing before we agree on a scope and timeline."} locale={locale}/>
  <section className="brand-soft py-16">
   <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 xl:grid-cols-3 lg:px-8">
    {quickOffers.map(offer=><article key={offer.id} id={offer.id} className="brand-card flex scroll-mt-28 flex-col p-6 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-widest text-[var(--ui-link)]">{ar?"سعر يبدأ من":"Starting from"}</p>
      <p className="mt-2 text-4xl font-black tracking-tight">{offer.price} <span className="text-base text-[var(--ui-muted)]">{ar?"جنيه":"EGP"}</span></p>
      <h2 className="mt-5 text-2xl font-black">{offer.title[locale]}</h2>
      <p className="brand-body mt-3 min-h-20 text-sm">{offer.ideal[locale]}</p>
      <ul className="mt-5 space-y-3">{offer.deliverables[locale].map(item=><li key={item} className="flex gap-2 text-sm leading-7"><CheckCircle2 size={17} className="mt-1 shrink-0 text-blue-600" aria-hidden="true"/>{item}</li>)}</ul>
      <div className="mt-6 space-y-3 border-t border-[var(--card-border)] pt-5">
       <p className="flex items-start gap-2 text-sm"><Timer size={18} className="mt-1 shrink-0 text-blue-600"/><span><strong>{ar?"المدة المتوقعة: ":"Timeline: "}</strong>{offer.timeline[locale]}</span></p>
       <p className="flex items-start gap-2 text-xs leading-6 text-[var(--ui-muted)]"><ShieldCheck size={17} className="mt-1 shrink-0"/><span>{ar?"خارج النطاق: ":"Exclusions: "}{offer.exclusions[locale]}</span></p>
      </div>
      <a href={createWhatsAppHref(ar?"أهلًا مافكس، مهتم بعرض "+offer.title.ar+"، والسعر المبدئي "+offer.price+" جنيه. محتاج تفاصيل النطاق.":"Hi Mavvix, I'm interested in "+offer.title.en+" from EGP "+offer.price+". Can we discuss scope?")} target="_blank" rel="noopener noreferrer" className="brand-button mt-auto w-full pt-4"><MessageCircle size={18}/>{ar?"استفسر عن الباقة":"Ask about this package"}<ArrowUpRight size={16}/></a>
    </article>)}
   </div>
   <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
     <div className="brand-dark rounded-2xl bg-[#102d4a] p-7 sm:p-9">
      <h2 className="text-2xl font-black text-white">{ar?"محتاج متجر كامل، نظام مخصص أو AI Agent؟":"Need a full store, custom system or AI agent?"}</h2>
      <p className="mt-3 max-w-3xl text-sm leading-8 text-slate-300">{ar?"المشاريع الأكبر بنحللها ونسعّرها حسب نطاق التنفيذ والتكاملات. الباقات دي نقطة بداية مش كل خدمات مافكس.":"We scope larger work separately; these quick-start packages are a practical entry point, not our complete service catalog."}</p>
      <Link href={localizePath(locale,"/contact")} className="brand-button mt-5">{ar?"اتكلم معانا":"Discuss a project"}<ArrowUpRight size={16}/></Link>
     </div>
   </div>
  </section>
 </>;
}
