import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { resolveLocale, type LocaleParams } from "@/lib/route";

const sectors = {
  "home-care": {
    ar: { tag: "للشركات ومقدمي خدمات الرعاية المنزلية", title: "طلبات الرعاية المنزلية تستحق نظامًا منظمًا.", intro: "اعرض خدماتك ومناطق التغطية، واستقبل طلبات الزيارات من موقع يحمل هويتك. تابع كل طلب من لوحة إدارة حسب نطاق التنفيذ.", service: "أتمتة الحجوزات", features: [["عرض الخدمات", "صفحات واضحة تساعد الزائر يفهم الخدمة ومناطق التغطية."], ["طلبات الزيارات", "نموذج يجمع المعلومات اللازمة للتواصل وتأكيد الطلب بواسطة فريقك."], ["إدارة الطلبات", "حالات الطلبات ومراجعتها من لوحة تحكم مخصصة."]], faq: [["هل يتم تأكيد الزيارة تلقائيًا؟","لا. فريق الشركة يؤكد الموعد والتغطية بعد مراجعة الطلب."],["هل النظام سجل طبي؟","لا. هذا حل لاستقبال طلبات الخدمات، وليس نظام سجلات طبية أو طوارئ."]] },
    en: { tag: "For home care businesses", title: "Give home care requests a clear path.", intro: "Present services and coverage, collect visit requests through a branded website and manage enquiries in a scoped admin workflow.", service: "Booking Automation", features: [["Service pages","Explain available services and coverage."],["Visit requests","Collect essential enquiry details for operator confirmation."],["Request management","Review requests and their status in an admin workflow."]], faq: [["Are visits confirmed automatically?","No. Your team confirms availability and coverage."],["Is this a medical record system?","No. It is service enquiry software, not a clinical or emergency system."]] }
  },
  travel: {
    ar: { tag:"لشركات السياحة والرحلات",title:"خلّي عميلك يختار رحلته قبل ما يكلمك.",intro:"موقع لعرض برامجك السياحية بلغات مناسبة للسوق المستهدف، مع طلبات الرحلات وعروض الأسعار وإدارة المحتوى.",service:"تطوير نظام أو موقع",features:[["برامج ورحلات","صفحات رحلات ووجهات وتفاصيل واضحة."],["لغات متعددة","محتوى مناسب للزوار حسب اللغات المتفق عليها."],["طلبات مخصصة","استقبل تفاصيل الرحلة والموعد والعدد وراجع العرض مع العميل."]],faq:[["هل الحجز مؤكد بمجرد الطلب؟","الطلب يصل لفريقك للمراجعة؛ التأكيد والدفع حسب الاتفاق."],["هل يمكن إضافة الدفع؟","نحدد بوابة الدفع والتكلفة والتكامل المطلوب في العرض."]] },
    en: { tag:"For travel operators",title:"Help travelers choose before they call.",intro:"Present travel packages in your target languages, collect tailored enquiries and manage content.",service:"Software system or website",features:[["Tour catalog","Clear tour and destination pages."],["Multilingual content","Languages agreed around your market."],["Tailored enquiries","Collect trip requirements before confirming a quote."]],faq:[["Is an enquiry a confirmed booking?","No. Your team reviews and confirms availability."],["Can payments be added?","Payment integrations are scoped separately."]] }
  },
  construction: {
    ar: { tag:"لشركات المقاولات والهندسة",title:"مشروعاتك القوية تستحق حضورًا رقميًا يليق بها.",intro:"اعرض خدمات شركتك وسابقة الأعمال بصورة منظمة، واستقبل طلبات عروض الأسعار مع معلومات تساعدك تبدأ التفاوض.",service:"تطوير نظام أو موقع",features:[["سابقة الأعمال","صفحات للمشروعات والصور والمواصفات المعتمدة."],["خدمات الشركة","محتوى واضح لكل تخصص وفئة عملاء."],["عروض الأسعار","نموذج طلب عرض سعر يساعد فريقك يتابع الفرص."]],faq:[["هل يمكن تحديث المشروعات؟","نحدد أدوات إدارة المحتوى المناسبة ضمن النطاق."],["هل تضمنون الحصول على عقود؟","لا. الموقع يسهل عرض الأعمال واستقبال الطلبات، لكن المبيعات تعتمد على عوامل أخرى."]] },
    en: { tag:"For engineering and construction firms",title:"Make your digital presence match your work.",intro:"Show services and approved project portfolios, and receive structured quotation enquiries.",service:"Software system or website",features:[["Project portfolio","Approved project photos and details."],["Service pages","Explain each capability clearly."],["Quote requests","Collect information your sales team can follow up."]],faq:[["Can we update projects?","Content management is scoped to your needs."],["Do you guarantee contracts?","No. The site supports discovery and enquiries; sales depend on other factors."]] }
  }
} as const;
type Sector = keyof typeof sectors;
type Props = { params: Promise<{ locale: string; sector: string }> };
function getSector(value: string): Sector { if (!Object.prototype.hasOwnProperty.call(sectors,value)) notFound(); return value as Sector; }
export async function generateMetadata({params}: Props): Promise<Metadata> {
 const {sector} = await params; const locale = await resolveLocale(params as LocaleParams); const data = sectors[getSector(sector)][locale];
 return {title: data.title + " | Mavvix", description:data.intro, robots:{index:false,follow:false}, alternates:{canonical:"https://mavvix.com/"+locale+"/campaigns/"+sector}};
}
export default async function CampaignPage({params}:Props) {
 const {sector} = await params; const locale=await resolveLocale(params as LocaleParams); const data=sectors[getSector(sector)][locale]; const ar=locale==="ar";
 return <>
 <section className="relative overflow-hidden bg-[#08132D] text-[#F8FAFC]">
   <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#1667f550,transparent_65%),radial-gradient(ellipse_at_bottom_left,#0bbfc725,transparent_60%)]"/>
   <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_.85fr]">
    <div><p className="text-sm font-bold tracking-wide text-[#67E8F9]">{data.tag}</p>
    <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.3] sm:text-6xl">{data.title}</h1>
    <p className="mt-6 max-w-xl text-lg leading-9 text-slate-300">{data.intro}</p>
    <div className="mt-8 flex flex-wrap gap-3"><a href="#request" className="rounded-xl bg-[#1667F5] px-6 py-4 font-bold text-white">{ar?"اطلب عرض تنفيذ":"Request a proposal"}</a><Link href={"/"+locale+"/portfolio"} className="rounded-xl border border-white/30 px-6 py-4 font-bold">{ar?"استكشف الحلول":"Explore solutions"}</Link></div>
    <p className="mt-5 text-sm text-slate-300">{ar?"نتفق على نطاق العمل والسعر قبل بدء التنفيذ.":"Scope and pricing agreed before work begins."}</p></div>
    <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-5 sm:p-8"><p className="mb-4 text-xs font-bold tracking-widest text-[#67E8F9]">MAVVIX / SOLUTIONS</p>{data.features.map(([title,desc],i)=><div key={title} className="mb-3 rounded-2xl border border-white/10 bg-[#102545] p-5 last:mb-0"><p className="text-sm font-bold text-[#67E8F9]">0{i+1}</p><h2 className="mt-1 text-xl font-bold">{title}</h2><p className="mt-2 text-sm leading-7 text-slate-300">{desc}</p></div>)}</div>
   </div>
 </section>
 <section className="section-pad"><div className="mx-auto max-w-7xl px-5 sm:px-8"><h2 className="text-3xl font-black">{ar?"من أول استفسار لحد الاتفاق":"From enquiry to agreement"}</h2><div className="mt-8 grid gap-4 sm:grid-cols-3">{(ar?[["01","تحديد الاحتياج"],["02","عرض النطاق والتكلفة"],["03","الاعتماد والتنفيذ"]]:[["01","Understand your needs"],["02","Agree scope and quote"],["03","Approve and build"]]).map(([n,t])=><div key={n} className="brand-card p-6"><span className="text-sm font-bold text-[var(--ui-link)]">{n}</span><p className="mt-3 text-lg font-bold">{t}</p></div>)}</div></div></section>
 <section className="section-pad bg-surface-secondary"><div className="mx-auto max-w-4xl px-5"><h2 className="text-3xl font-black">{ar?"أسئلة قبل التنفيذ":"Before you start"}</h2><div className="mt-6 space-y-3">{data.faq.map(([q,a])=><details key={q} className="brand-card p-5"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 leading-7 text-[var(--ui-muted)]">{a}</p></details>)}</div></div></section>
 <section id="request" className="section-pad scroll-mt-24"><div className="mx-auto grid max-w-7xl items-start gap-8 px-5 sm:px-8 lg:grid-cols-2"><div><h2 className="text-3xl font-black">{ar?"احك لنا عن شركتك":"Tell us about your business"}</h2><p className="mt-4 leading-8 text-[var(--ui-muted)]">{ar?"حدد طبيعة النشاط والميزانية وموعد البدء في النموذج، حتى نراجع ملاءمة الحل معك. لا ترسل بيانات عملاء أو مرضى أو معلومات سرية.":"Include business type, budget and timeline so we can assess fit. Do not submit customer, patient or confidential data."}</p></div><ContactForm locale={locale} initialService={data.service} requireQualification campaignSector={getSector(sector)}/></div></section>
 </>;
}
