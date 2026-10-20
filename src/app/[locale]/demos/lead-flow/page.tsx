import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LeadFlowDemo } from "@/components/LeadFlowDemo";
import { PageIntro } from "@/components/PageIntro";
import { JsonLd } from "@/components/JsonLd";
import { getBreadcrumbSchema } from "@/lib/schema";
import { localizePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { LocaleParams, resolveLocale } from "@/lib/route";

const entry = {
 path:"/demos/lead-flow",
 title:{ar:"ديمو تفاعلي لتنظيم الاستفسارات والمتابعة | مافكس",en:"Interactive Lead Intake & Follow-Up Demo | Mavvix"},
 description:{ar:"جرّب نموذجًا تفاعليًا يوضح رحلة استفسار طالب في مركز تدريب، من اختيار الكورس لتسجيل الطلب ومتابعة حالته. بيانات تجريبية بدون ربط خارجي.",en:"Try a browser-only sample training center lead flow: course selection, lead intake and staff follow-up status. No live CRM or WhatsApp connection."},
 keywords:["نموذج تنظيم العملاء","إدارة استفسارات الأكاديميات","نظام متابعة leads","interactive lead flow","training center lead management"],
};

export async function generateMetadata({params}:{params:LocaleParams}):Promise<Metadata>{
 return buildMetadata(await resolveLocale(params),entry);
}

export default async function InteractiveDemoPage({params}:{params:LocaleParams}){
 const locale=await resolveLocale(params);const ar=locale==="ar";
 return <>
  <JsonLd id={"demo-breadcrumb-"+locale} data={getBreadcrumbSchema(locale,[{name:ar?"الرئيسية":"Home",path:"/"},{name:ar?"نماذج توضيحية":"Concepts",path:"/portfolio"},{name:ar?"ديمو متابعة الاستفسارات":"Lead flow demo",path:"/demos/lead-flow"}])}/>
  <PageIntro locale={locale}
   eyebrow={ar?"ديمو تفاعلي • بيانات افتراضية":"Interactive demo • sample data"}
   title={ar?"جرّب رحلة العميل بنفسك، من الاستفسار للمتابعة.":"Explore how an inquiry becomes an organized follow-up."}
   text={ar?"اختار برنامجًا وطريقة الحضور، وسجّل طلبًا تجريبيًا، وغيّر حالته في لوحة المتابعة. محاكاة قابلة للتجربة داخل المتصفح وليست نظامًا منفذًا لعميل أو تكامل واتساب حيًا.":"Pick a course and attendance format, create a sample lead and update its pipeline status. This is a browser-only prototype, not a live customer system."}
  />
  <section className="brand-soft py-12 sm:py-16">
   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <LeadFlowDemo locale={locale}/>
    <div className="brand-dark mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0e2d4d] p-7 sm:flex-row sm:items-center">
     <div><h2 className="text-2xl font-black text-white">{ar?"عايز مسار مناسب لنشاطك؟":"Want a workflow for your actual business?"}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">{ar?"التنفيذ الفعلي محتاج تحديد الأسئلة والبيانات والتكاملات والصلاحيات ووجهة حفظ الطلبات. بنوضح التكلفة والمدة قبل الاتفاق.":"Real deployment needs scoped data fields, integrations, access control and a reliable storage destination; timeline and price are defined before work."}</p>
     </div>
     <Link href={localizePath(locale,"/contact")} className="brand-button shrink-0">{ar?"ناقش تنفيذ فكرتك":"Discuss your workflow"}<ArrowUpRight size={17}/></Link>
    </div>
   </div>
  </section>
 </>;
}
