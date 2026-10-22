import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Locale } from "@/lib/types";
import { localizePath } from "@/lib/i18n";

const photos=[
 {file:"/images/mavvix/00-homepage/home-real-product-deliverables-showcase.webp",
  alt:{ar:"تصور توضيحي لشاشات تسليم موقع، إدارة طلبات ومتابعة العملاء",en:"Illustrative web product handover: site, lead management and operations"},
  title:{ar:"بدل صورة عامة: شوف شكل الحل اللي بنتكلم عنه",en:"See the product structure, not another stock photograph"},
  body:{ar:"واجهة يراها عميلك، ولوحة متابعة داخلية يستخدمها فريقك، ومسار واضح يربط الاتنين.",en:"A customer-facing interface, an operational dashboard and a traceable handoff between them."}},
 {file:"/images/mavvix/00-homepage/home-solutions-four-categories.webp",
  alt:{ar:"عرض توضيحي لأربع فئات: مواقع، متاجر، أتمتة وبيانات تشغيل",en:"Illustrated website, e-commerce, workflow and operations categories"},
  title:{ar:"نبدأ بالمشكلة مش بأكبر نظام",en:"Start with the workflow that actually needs fixing"},
  body:{ar:"ممكن تحتاج صفحة مؤهلة للطلبات فقط، أو ربط واتساب وCRM، أو تطوير نظام خاص بعد توثيق خطوات التشغيل.",en:"The right answer might be a focused landing page, CRM/WhatsApp integration, or custom software after mapping operations."}},
];
const exists=(src:string)=>existsSync(join(process.cwd(),"public",src.slice(1)));

export function ProductionShowcase({locale}:{locale:Locale}) {
 const ar=locale==="ar";
 const visible=photos.filter(x=>exists(x.file));
 // The visual package is published separately: never ship broken image URLs.
 if(!visible.length)return null;
 return <section className="section-pad brand-soft" aria-labelledby="delivery-visual-heading">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
   <div className="flex flex-wrap items-end justify-between gap-5">
    <div className="max-w-3xl">
     <p className="brand-eyebrow">{ar?"تجربة ملموسة":"See what's involved"}</p>
     <h2 id="delivery-visual-heading" className="brand-heading mt-3">{ar?"من أول رسالة العميل لحد متابعة طلبه جوّه شركتك":"From customer inquiry to an organized next action"}</h2>
     <p className="brand-body mt-4">{ar?"مش بنبدأ بمميزات على الورق. بنوضح رحلة الاستخدام والواجهات والبيانات المطلوبة قبل ما نحدد نطاق التطوير.":"Before estimating a project, we identify the user journey, the information to collect, the staff responsible and the handover."}</p>
    </div>
    <Link href={localizePath(locale,"/demos/lead-flow")} className="brand-button">{ar?"جرب مسار المتابعة بنفسك":"Try the lead-flow demo"}<ArrowUpRight size={16}/></Link>
   </div>
   <div className="mt-9 grid gap-6 lg:grid-cols-2">
    {visible.map(photo=><figure key={photo.file} className="brand-card overflow-hidden">
     <div className="relative aspect-[16/10] bg-[var(--surface-secondary)]">
      <Image src={photo.file} fill sizes="(max-width:1024px) 100vw, 50vw" alt={photo.alt[locale]} className="object-contain" quality={85}/>
     </div>
     <figcaption className="p-6">
      <h3 className="text-xl font-black text-[var(--foreground)]">{photo.title[locale]}</h3>
      <p className="brand-body mt-3 text-sm">{photo.body[locale]}</p>
      <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-[var(--ui-muted)]"><CheckCircle2 size={15} className="mt-1 shrink-0 text-[var(--ui-link)]"/>{ar?"واجهة توضيحية ببيانات افتراضية؛ ليست لقطة من حساب عميل أو منتج جاهز للبيع.":"Illustrative design with sample data, not a verified client screenshot or a ready-made product."}</p>
     </figcaption>
    </figure>)}
   </div>
  </div>
 </section>;
}
