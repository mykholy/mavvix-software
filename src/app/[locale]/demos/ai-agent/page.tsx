import type { Metadata } from "next";
import { AiAgentDemo } from "@/components/AiAgentDemo";
import { buildMetadata } from "@/lib/seo";
import { resolveLocale } from "@/lib/route";

type Params = Promise<{ locale: string }>;
export async function generateMetadata({params}:{params:Params}):Promise<Metadata> {
 const locale=await resolveLocale(params);
 return buildMetadata(locale,{
   path:"/demos/ai-agent",
   title: {
     ar:"تجربة توضيحية لمساعد خدمة عملاء AI وتحويل المحادثات | مافكس",
     en:"AI Customer Service Assistant — Interactive Sample | Mavvix",
   },
   description:{
     ar:"جرب سيناريوهات توضيحية لردود مساعد خدمة العملاء، واكتشف متى يعتمد على بيانات الشركة ومتى يحول السؤال لموظف. محاكاة بدون جمع بيانات شخصية.",
     en:"Explore a transparent, scripted demo showing knowledge-grounded AI support behavior and safe human handoff. No personal data collected.",
   },
 });
}
export default async function AiAgentDemoPage({params}:{params:Params}) {
 const locale=await resolveLocale(params);
 const ar=locale==="ar";
 return <main className="bg-[#f5f8fc]">
  <header className="bg-[#08172b] px-4 py-16 text-center text-white sm:py-20">
   <div className="mx-auto max-w-3xl">
    <p className="text-xs font-black tracking-wider text-teal-300">{ar?"تجربة المنتج":"SAMPLE EXPERIENCE"}</p>
    <h1 className="mt-5 text-3xl font-black leading-snug sm:text-5xl">{ar?"شوف المساعد الذكي هيرد إزاي — وإمتى يسيب القرار لموظف":"See how a customer assistant answers — and when a human should take over"}</h1>
    <p className="mt-5 text-base leading-8 text-slate-300">{ar?"4 أسئلة من رحلة عميل افتراضية تساعدك تتخيل استخدام المساعد في نشاطك. بدون بيانات شخصية، وبدون ادعاء إن ده نظام جاهز للحجز.":"Four illustrative customer questions. Try grounded answers, unknown prices, and human escalation without any personal data."}</p>
   </div>
  </header>
  <div className="px-4 py-12 sm:px-6 sm:py-16"><AiAgentDemo locale={locale}/></div>
 </main>;
}
