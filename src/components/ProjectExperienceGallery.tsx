import Link from "next/link";
import { ArrowUpRight, Building2, Globe2, HeartPulse, Map, Monitor, Smartphone } from "lucide-react";
import type {Locale} from "@/lib/types";

const projects=[
 {id:"home-care",Icon:HeartPulse,accent:"#0F766E",soft:"#E0F2EF",ar:{title:"موقع خدمات الرعاية المنزلية",tag:"HOME CARE",headline:"رحلة طلب زيارة واضحة",body:"عرض الخدمات والتغطية الجغرافية، ثم استقبال طلب زيارة يراجعه فريق الشركة.",features:["عرض الخدمات","طلبات الزيارات","محتوى عربي وإنجليزي"]},en:{title:"Home care service website",tag:"HOME CARE",headline:"A clear route to a visit request",body:"Service and coverage presentation with a visit enquiry for the operator to review.",features:["Service pages","Visit enquiries","Arabic and English"]}},
 {id:"travel",Icon:Map,accent:"#92531B",soft:"#F8ECDA",ar:{title:"موقع برامج سياحية",tag:"TRAVEL",headline:"من استكشاف الوجهة إلى طلب الرحلة",body:"عرض البرامج والوجهات وجمع تفاصيل طلب الرحلة قبل التأكيد مع الشركة.",features:["برامج ووجهات","طلبات مخصصة","محتوى متعدد اللغات"]},en:{title:"Travel operator website",tag:"TRAVEL",headline:"From discovery to trip enquiry",body:"Show tour programs and destinations and collect trip requirements before operator confirmation.",features:["Tour catalog","Tailored enquiries","Multilingual content"]}},
 {id:"construction",Icon:Building2,accent:"#365D86",soft:"#E4EDF8",ar:{title:"موقع شركة هندسية",tag:"ENGINEERING",headline:"سابقة الأعمال في واجهة منظمة",body:"عرض تخصصات الشركة والمشروعات ونموذج طلب عرض سعر للمراجعة.",features:["صفحات المشروعات","عرض الخدمات","طلبات عروض الأسعار"]},en:{title:"Engineering company website",tag:"ENGINEERING",headline:"A structured project portfolio",body:"Present engineering capabilities, projects and quotation enquiries for review.",features:["Project pages","Service presentation","Quote enquiries"]}}
] as const;

export function ProjectExperienceGallery({locale}:{locale:Locale}){
 const ar=locale==="ar";
 return <section id="project-experiences" className="section-pad" aria-labelledby="project-experiences-title">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
   <div className="mb-8 grid gap-4 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
    <div><p className="text-xs font-bold tracking-widest text-[var(--ui-link)]">MAVVIX / PRODUCT EXPERIENCES</p><h2 id="project-experiences-title" className="mt-3 text-3xl font-black leading-snug sm:text-5xl">{ar?"شوف تجربة المنتج قبل ما تبدأ":"Experience the product before you start"}</h2></div>
    <p className="brand-body text-base leading-8">{ar?"استكشف مسارات تفاعلية مستوحاة من حلول بنيناها لقطاعات مختلفة. العروض التالية توضيحية، وليست صورًا من مواقع العملاء أو نتائج مبيعات موثقة.":"Explore interactive workflows inspired by solutions built for different industries. These are illustrative experiences, not client screenshots or verified business results."}</p>
   </div>
   <div className="grid gap-5 lg:grid-cols-3">
   {projects.map(p=>{const d=p[locale],Icon=p.Icon;return <article key={p.id} data-project-experience={p.id} className="brand-card flex min-w-0 flex-col overflow-hidden rounded-[1.5rem]">
    <div className="bg-[#08132D] p-4 text-white sm:p-5">
     <div className="flex items-center justify-between gap-3"><span className="text-xs font-bold tracking-widest text-cyan-100">{d.tag}</span><Icon size={21} className="text-cyan-100" aria-hidden="true"/></div>
     <div className="mt-5 rounded-xl border border-white/15 bg-[#102744] p-3">
      <div className="flex items-center gap-2 pb-3 text-xs text-slate-200"><Monitor size={16} aria-hidden="true"/><span className="flex-1">{ar?"عرض توضيحي للواجهة":"Illustrative interface"}</span><Smartphone size={16} aria-hidden="true"/></div>
      <div className="rounded-lg p-4 text-slate-900" style={{background:p.soft}}>
       <div className="flex items-center gap-2"><span className="grid size-9 shrink-0 place-items-center rounded-lg text-white" style={{background:p.accent}}><Icon size={19} aria-hidden="true"/></span><span className="text-xs font-bold">{d.title}</span></div>
       <p className="mt-4 text-xl font-black leading-snug">{d.headline}</p>
       <div className="mt-4 space-y-2">{d.features.map(f=><div key={f} className="rounded-lg bg-white/90 px-3 py-2 text-xs font-bold">{f}</div>)}</div>
      </div>
     </div>
    </div>
    <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
      <div><p className="text-xs font-bold text-[var(--ui-muted)]">{ar?"تجربة تفاعلية · نطاق مقترح":"Interactive demo · proposed scope"}</p><h3 className="mt-2 text-xl font-black">{d.title}</h3></div>
      <p className="brand-body text-sm leading-7">{d.body}</p>
      <Link href={"/"+locale+"/campaigns/"+p.id} className="brand-button mt-auto flex min-h-12 items-center justify-between gap-2">{ar?"استكشف التجربة":"Explore experience"}<ArrowUpRight size={18} aria-hidden="true"/></Link>
    </div>
   </article>})}
   </div>
   <div className="brand-card mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
    <div className="flex min-w-0 items-start gap-3"><Globe2 size={25} className="mt-1 shrink-0 text-[var(--ui-link)]" aria-hidden="true"/><div><h3 className="font-black">{ar?"عايز تشوف تطبيق مناسب لنشاطك؟":"Want a walkthrough for your business?"}</h3><p className="brand-body mt-1 text-sm leading-7">{ar?"ناقش معانا احتياجك علشان نعرض لك تجربة مناسبة ونحدد نطاق التنفيذ.":"Discuss your needs so we can demonstrate a relevant workflow and agree on scope."}</p></div></div>
    <Link href={"/"+locale+"/contact"} className="brand-button-outline shrink-0 text-center">{ar?"ناقش مشروعك":"Discuss your project"}</Link>
   </div>
  </div>
 </section>;
}
