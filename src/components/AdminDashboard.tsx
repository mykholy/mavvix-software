"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity, ArrowLeft, ArrowUpLeft, BarChart3, CheckCircle2, Clock3,
  Eye, Globe2, Inbox, MousePointerClick, RefreshCw, Users
} from "lucide-react";

type Entry = { name: string; count: number };
type Summary = { activeUsers: number; newUsers: number; sessions: number; views: number; engagementRate: number; avgSessionSeconds: number };
type Ga = { periodDays: number; summary: Summary; daily: { date: string; users: number; sessions: number; views: number }[];
  pages: { path: string; views: number; users: number; engagementSecondsPerView: number }[];
  channels: Entry[]; devices: Entry[]; countries: Entry[]; events: Entry[]; sampled: boolean; realtimeUsers: number | null; fetchedAt: string };
type Lead = { id: string; name: string; service: string; created_at: string; status: string; lead_type: string };
type Leads = { count: number; totalLoaded: number; incomplete: boolean; statuses: Record<string, number>; kindCounts: {customer:number;referral:number;agency:number}; customerStatuses: Record<string,number>; customerSources:Entry[];customerServices:Entry[];
  daily: { date: string; count: number }[]; sources: Entry[]; services: Entry[]; recent: Lead[] };
type Report = { ok: boolean; days: number; generatedAt: string; leads: { status: string; data: Leads | null };
  ga4: { status: string; data: Ga | null } };
const statusLabels: Record<string, string> = { new: "جديد", contacted: "تم التواصل", qualified: "مؤهل", won: "تم الاتفاق", lost: "مغلق" };
const events: Record<string, string> = {
  lead_submit_success: "طلبات محفوظة", whatsapp_click: "نقرات واتساب",
  contact_handoff_open: "فتح قناة التواصل", partner_inquiry_open: "استفسار شراكة",
  form_start: "بدء النموذج", cta_click: "النقر على زر الإجراء",
};
const nf = new Intl.NumberFormat("ar-EG");
const fmt = (n: number | null | undefined) => n === null || n === undefined ? "—" : nf.format(Math.round(n));
const duration = (sec: number | null | undefined) =>
  sec == null ? "—" : sec >= 60 ? fmt(sec / 60) + " د" : fmt(sec) + " ث";
const day = (date: string) => {
  if (!/^\d{8}$/.test(date)) return date;
  return date.slice(6, 8) + "/" + date.slice(4, 6);
};
const dateTime = (date: string) => new Date(date).toLocaleString("ar-EG", { timeZone: "Africa/Cairo", dateStyle: "medium", timeStyle: "short" });

function Card({ title, value, hint, icon: Icon, accent = "blue" }: { title: string; value: string; hint: string; icon: typeof Users; accent?: "blue" | "teal" | "violet" | "amber" }) {
  const theme = { blue: "bg-[#eaf2ff] text-[#2169e9]", teal: "bg-[#e7f9f5] text-[#0e9b91]", violet: "bg-[#f0edff] text-[#7958cf]", amber: "bg-[#fff6e6] text-[#bd8527]" }[accent];
  return <section className="min-w-0 rounded-[22px] border border-[#e5ebf4] bg-white p-3 shadow-[0_7px_30px_#142d5308] sm:p-5">
    <div className="flex items-start justify-between gap-2"><p className="text-xs font-semibold leading-5 text-slate-600 sm:text-sm">{title}</p><span className={"flex size-8 shrink-0 items-center justify-center rounded-xl sm:size-11 " + theme}><Icon size={21}/></span></div>
    <p className="mt-3 text-2xl font-black tabular-nums tracking-tight sm:mt-5 sm:text-3xl text-[#112845]" dir="auto">{value}</p>
    <p className="mt-2 text-xs leading-5 text-slate-600 sm:mt-3">{hint}</p>
  </section>;
}
function Panel({ title, desc, children, extra }: { title: string; desc?: string; children: React.ReactNode; extra?: React.ReactNode }) {
  return <section className="min-w-0 rounded-[22px] border border-[#e5ebf4] bg-white p-5 shadow-[0_7px_30px_#142d5308] sm:p-6">
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div><h2 className="text-base font-black text-[#112845] sm:text-lg">{title}</h2>{desc ? <p className="mt-1 text-xs leading-5 text-slate-500">{desc}</p> : null}</div>{extra}
    </div>{children}
  </section>;
}
function Bars({ items, empty = "لا توجد بيانات للفترة المختارة" }: { items: Entry[]; empty?: string }) {
  if (!items.length) return <Empty message={empty}/>;
  const max = Math.max(1, ...items.map((x) => x.count));
  return <div className="space-y-5">{items.slice(0, 7).map((row) => <div key={row.name} className="min-w-0">
    <div className="mb-2 flex justify-between gap-3 text-sm"><span className="min-w-0 truncate font-semibold text-slate-700" dir="auto" title={row.name}>{row.name}</span><strong className="shrink-0 tabular-nums text-[#1b4c8c]">{fmt(row.count)}</strong></div>
    <div className="h-[7px] overflow-hidden rounded-full bg-[#edf2f8]"><div className="h-full rounded-full bg-gradient-to-l from-[#176df4] to-[#10bfc5]" style={{ width: (row.count / max * 100) + "%" }}/></div>
  </div>)}</div>;
}
function Empty({ message }: { message: string }) { return <p className="rounded-xl bg-[#f4f7fb] p-7 text-center text-sm leading-7 text-slate-500">{message}</p>; }
function Trend({ points, label }: { points: { label: string; value: number }[]; label: string }) {
  if (!points.length) return <Empty message="لا توجد أيام مسجلة لهذه الفترة."/>;
  const max = Math.max(1, ...points.map((x) => x.value));
  const coords = points.map((p, i) => [points.length === 1 ? 50 : i * 100 / (points.length - 1), 92 - (p.value / max) * 78]);
  const line = coords.map(([x, y], i) => (i ? "L" : "M") + x + "," + y).join(" ");
  const fill = line + " L100,100 L0,100 Z";
  return <div role="img" aria-label={label + ": " + points.map((p) => p.label + " " + p.value).join("، ")}>
    <svg className="h-56 w-full overflow-visible" viewBox="0 0 100 105" preserveAspectRatio="none">
      <defs><linearGradient id="admin-chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2a7ef5" stopOpacity=".22"/><stop offset="100%" stopColor="#2a7ef5" stopOpacity="0"/></linearGradient></defs>
      {[14,40,66,92].map(y=><line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#e9eef5" strokeWidth=".35" vectorEffect="non-scaling-stroke"/>)}
      <path d={fill} fill="url(#admin-chart-fill)"/><path d={line} fill="none" stroke="#2477f2" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
      {points.length <= 8 ? coords.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="1.2" fill="#1e6fe8" stroke="white" strokeWidth=".5"/>) : null}
    </svg>
    <div className="mt-3 flex justify-between gap-2 text-xs text-slate-500"><span>{points[0].label}</span><span>{points[points.length-1].label}</span></div>
  </div>;
}

export function AdminDashboard() {
  const [days, setDays] = useState<7 | 30 | 90>(30);
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestVersion=useRef(0);
  const reload = useCallback(async () => {
    const version=++requestVersion.current;
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/admin/insights?days=" + days, { cache: "no-store" });
      if(version!==requestVersion.current)return;
      if (response.status === 401) { window.location.assign("/admin/login"); return; }
      if (!response.ok) throw new Error("تعذر تحميل التقرير. جرّب تحديث الصفحة.");
      const data=await response.json();if(version===requestVersion.current)setReport(data);
    } catch (e) { if(version===requestVersion.current){setReport(null); setError(e instanceof Error ? e.message : "حدث خطأ أثناء التحميل");} }
    finally { if(version===requestVersion.current)setLoading(false); }
  }, [days]);
  useEffect(() => { void reload(); }, [reload]);
  const leads = report?.leads.data, ga = report?.ga4.data;
  const gaReady = report?.ga4.status === "ready";
  const leadReady = report?.leads.status === "ready";
  const eventsFound = ga?.events.filter((event) => event.name in events && event.count > 0) || [];
  const qualified = (leads?.customerStatuses?.qualified || 0) + (leads?.customerStatuses?.won || 0);
  return <div className="space-y-7">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e7f2ff] px-3 py-1.5 text-xs font-bold text-[#1760c0]"><Activity size={14}/> مركز النمو والمبيعات</div>
        <h1 className="text-2xl font-black tracking-tight text-[#102744] sm:text-[32px]">صورة أوضح لأداء Mavvix</h1>
        <p className="mt-2 text-sm leading-7 text-slate-500">زيارات الموقع، اهتمامات الجمهور، والطلبات التي وصلت للشركة — في مكان واحد.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1" aria-label="الفترة الزمنية">
          {([7,30,90] as const).map((n)=><button key={n} onClick={()=>{setReport(null);setDays(n);}} aria-pressed={days===n} className={"rounded-lg px-3 py-2 text-xs font-bold transition " + (days===n?"bg-[#156cf2] text-white shadow":"text-slate-600 hover:bg-slate-100")}>{n} يوم</button>)}
        </div>
        <button title="تحديث الإحصائيات" onClick={()=>void reload()} disabled={loading} className="rounded-xl border border-slate-200 bg-white p-2.5 text-[#1b5ab3] disabled:opacity-50"><RefreshCw size={17} className={loading ? "animate-spin" : ""}/><span className="sr-only">تحديث</span></button>
      </div>
    </div>
    {error ? <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p> : null}
    {loading ? <div role="status" className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">جارٍ تحديث البيانات الفعلية…</div> : null}
    {report ? <p className="text-xs text-slate-500">الفترة: آخر {days} يوم • آخر تحديث للعرض: {dateTime(report.generatedAt)} • الأوقات المعروضة للطلبات بتوقيت القاهرة</p> : null}
    <div className="grid gap-3 min-[380px]:grid-cols-2 xl:grid-cols-4">
      <Card title="عملاء الخدمات" value={leadReady ? fmt(leads?.kindCounts?.customer) : "—"} hint="استفسارات الخدمات خلال الفترة المختارة" icon={Inbox}/>
      <Card title="زوار نشطون (GA4)" value={gaReady ? fmt(ga?.summary.activeUsers) : "—"} hint="مستخدمون نشطون وافقوا على القياس" icon={Users} accent="teal"/>
      <Card title="نشطون الآن (30 دقيقة)" value={gaReady && ga?.realtimeUsers != null ? fmt(ga.realtimeUsers) : "—"} hint="GA4 Realtime · آخر 30 دقيقة" icon={Activity} accent="violet"/>
      <Card title="متوسط مدة الجلسة" value={gaReady ? duration(ga?.summary.avgSessionSeconds) : "—"} hint="متوسط الجلسة حسب تعريف GA4" icon={Clock3} accent="amber"/>
    </div>
    <section aria-label="أنواع الطلبات" className="rounded-[24px] bg-[#08132D] p-5 text-white sm:p-7"><p className="text-xs font-bold tracking-wide text-cyan-200">MAVVIX / ACQUISITION</p><h2 className="mt-2 text-xl font-black">مصادر الفرص التجارية</h2><p className="mt-1 text-sm leading-7 text-slate-300">طلبات العملاء منفصلة عن طلبات التعاون؛ لا تُحتسب طلبات المسوقين كعملاء خدمات.</p><div className="mt-5 grid gap-3 sm:grid-cols-3">{([{kind:"customer",title:"عملاء الخدمات"},{kind:"referral",title:"مسوقون بالعمولة"},{kind:"agency",title:"شركاء الوكالات"}] as const).map(k=><Link key={k.kind} href={"/admin/leads?kind="+k.kind} className="min-w-0 rounded-xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"><p className="text-sm text-slate-200">{k.title}</p><p className="mt-2 text-3xl font-black tabular-nums">{leadReady?fmt(leads?.kindCounts?.[k.kind]):"—"}</p><span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-cyan-200">عرض كل الطلبات <ArrowLeft size={14} aria-hidden="true"/></span></Link>)}</div></section>
    <div className="grid gap-3 min-[380px]:grid-cols-2 xl:grid-cols-4">
      <Card title="مشاهدات الصفحات" value={gaReady ? fmt(ga?.summary.views) : "—"} hint="المشاهدات المسجلة في GA4" icon={Eye} accent="violet"/>
      <Card title="طلبات بانتظار التواصل" value={leadReady ? fmt(leads?.customerStatuses?.new) : "—"} hint="ابدأ التواصل معهم قبل أن يفقدوا الاهتمام" icon={MousePointerClick} accent="amber"/>
      <Card title="عملاء مؤهلون أو تم الاتفاق" value={leadReady ? fmt(qualified) : "—"} hint="حالة الطلبات خلال الفترة" icon={CheckCircle2} accent="teal"/>
      <Card title="معدل التفاعل (GA4)" value={gaReady ? (ga!.summary.engagementRate * 100).toFixed(1) + "%" : "—"} hint="نسبة الجلسات المتفاعلة إلى الجلسات" icon={BarChart3} accent="blue"/>
    </div>
    {leadReady && leads?.incomplete ? <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">تجاوز سجل الطلبات 5000 سجل؛ أعداد العملاء في الملخص جزئية وليست الإجمالي الكامل. تصدير وإدارة الطلبات ما زالا متاحين.</p> : null}
    <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
      <Panel title="حركة الزيارات" desc={gaReady ? "الزوار النشطون يومًا بيوم بحسب GA4" : "مؤشر طلبات العملاء إلى أن يتم تفعيل GA4 Data API"}
        extra={<span className="rounded-full bg-[#eef5ff] px-3 py-1.5 text-xs font-bold text-[#2467c8]">{gaReady ? "مصدر: Google Analytics" : "مصدر: طلبات الموقع"}</span>}>
        <Trend points={gaReady ? ga!.daily.map((d)=>({label:day(d.date),value:d.users})) : (leads?.daily || []).map((d)=>({label:d.date.slice(5),value:d.count}))} label={gaReady ? "عدد الزوار يوميًا" : "عدد الطلبات يوميًا"}/>
        {gaReady ? <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-5 text-center">
          <div><strong className="block text-lg text-[#143867]">{fmt(ga?.summary.sessions)}</strong><small className="text-xs text-slate-500">جلسة</small></div>
          <div><strong className="block text-lg text-[#143867]">{fmt(ga?.summary.newUsers)}</strong><small className="text-xs text-slate-500">زائر جديد</small></div>
          <div><strong className="block text-lg text-[#143867]">{fmt(ga?.summary.views)}</strong><small className="text-xs text-slate-500">مشاهدة</small></div>
        </div> : null}
      </Panel>
      <Panel title="حالة فرص العملاء" desc="عملاء الخدمات فقط خلال الفترة الحالية">
        {leadReady && leads && (leads.kindCounts?.customer??0) > 0 ? <div className="space-y-5">
          <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">{Object.entries(leads.customerStatuses??{}).map(([key,count],i)=><div key={key} style={{width:(count/leads.kindCounts.customer*100)+"%",background:["#f2aa48","#508af0","#735fd9","#12b8a7","#98a5b9"][i]}}/>)}</div>
          <div className="grid grid-cols-2 gap-3">{Object.entries(leads.customerStatuses??{}).map(([key,value],i)=><div key={key} className="flex items-center gap-2 text-sm"><span className="size-2.5 rounded-full" style={{background:["#f2aa48","#508af0","#735fd9","#12b8a7","#98a5b9"][i]}}/><span className="text-slate-600">{statusLabels[key]}</span><strong className="mr-auto text-slate-900">{fmt(value)}</strong></div>)}</div>
          <Link href="/admin/leads?kind=customer" className="inline-flex items-center gap-2 text-sm font-bold text-[#1767dd]">إدارة طلبات الخدمات <ArrowLeft size={16}/></Link>
        </div> : <Empty message={leadReady ? "لا توجد طلبات في الفترة المختارة." : "تعذر تحميل الطلبات من قاعدة البيانات."}/>}
      </Panel>
    </div>
    <div id="analytics" className="scroll-mt-28">
      <div className="mb-4 flex items-center gap-2"><Globe2 size={20} className="text-[#176bf0]"/><h2 className="text-xl font-black text-[#102744]">تجربة الزائر داخل الموقع</h2></div>
      {!gaReady ? <div className="mb-5 rounded-[22px] border border-dashed border-[#b7cbea] bg-[#edf5ff] p-6">
        <p className="font-black text-[#103d7e]">ربط إحصائيات Google Analytics باللوحة {report?.ga4.status === "unavailable" ? "غير متاح حاليًا" : "لم يكتمل بعد"}</p>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-[#456586]">تتبّع GA4 موجود أصلًا على الموقع، لكن عرض التقارير داخل لوحة الإدارة يتطلب GA4 Property ID وحساب خدمة له صلاحية Viewer ومتغيرات آمنة على Hostinger. لن نعرض أرقامًا تجريبية بدل الأرقام الحقيقية.</p>
        <a href="https://analytics.google.com/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#1767df]">فتح Google Analytics <ArrowUpLeft size={16}/></a>
      </div> : null}
    </div>
    <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
      <Panel title="أكثر الصفحات زيارة" desc="المشاهدات ومتوسط ثواني التفاعل لكل مشاهدة، وليس زمن بقاء كل شخص على حدة.">
        {gaReady && ga?.pages.length ? <div className="overflow-x-auto">
          <table className="w-full min-w-[430px] text-right text-sm">
            <thead className="border-b border-slate-100 text-xs text-slate-500"><tr><th className="pb-4 font-semibold">الصفحة</th><th className="pb-4 text-left font-semibold">المشاهدات</th><th className="pb-4 text-left font-semibold">ثوانٍ / مشاهدة</th></tr></thead>
            <tbody>{ga.pages.slice(0,12).map((p)=><tr key={p.path} className="border-b border-slate-100 last:border-0"><td className="max-w-[300px] py-3.5 pl-3"><a href={p.path.startsWith("/")?p.path:"#"} target="_blank" rel="noopener noreferrer" dir="ltr" className="block truncate text-[#1c62bc] hover:underline">{p.path}</a></td><td className="py-3.5 text-left font-bold">{fmt(p.views)}</td><td className="py-3.5 text-left text-slate-600">{duration(p.engagementSecondsPerView)}</td></tr>)}</tbody>
          </table>
        </div> : <Empty message={gaReady ? "لا توجد مشاهدات صفحات في الفترة المحددة." : "ستظهر الصفحات بعد توصيل GA4 Data API."}/>}
      </Panel>
      <Panel title="مصادر الزيارات" desc="جلسات الموقع حسب قناة الاكتساب في GA4"><Bars items={gaReady ? ga?.channels || [] : []}/></Panel>
    </div>
    <div className="grid gap-5 lg:grid-cols-3">
      <Panel title="الأجهزة" desc="زوار نشطون حسب فئة الجهاز">{gaReady ? <Bars items={(ga?.devices || []).map((e)=>({name:({mobile:"موبايل",desktop:"كمبيوتر",tablet:"تابلت"} as Record<string,string>)[e.name] || e.name,count:e.count}))}/> : <Empty message="بيانات الأجهزة غير متاحة بعد."/>}</Panel>
      <Panel title="الدول" desc="التوزيع الجغرافي التقريبي للزيارات">{gaReady ? <Bars items={ga?.countries || []}/> : <Empty message="بيانات الدول غير متاحة بعد."/>}</Panel>
      <Panel title="أهم التفاعلات" desc="أحداث GA4 المسجلة بعد الموافقة على القياس">
        {gaReady ? <Bars items={eventsFound.map((e)=>({name:events[e.name],count:e.count}))} empty="لم تُسجل أحداث تواصل مختارة في هذه الفترة."/> : <Empty message="تظهر أحداث النقر والتواصل عند تفعيل قراءة GA4."/>}
        {gaReady && ga?.events.some(e=>e.name==="lead_submit_success") ? <p className="mt-4 text-xs leading-6 text-slate-500">أحداث GA4 قد تقل عن الطلبات المحفوظة بسبب رفض الموافقة أو حظر التحليلات.</p> : null}
      </Panel>
    </div>
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel title="الخدمات الأكثر طلبًا" desc="طلبات الخدمات المحفوظة في نظام التخزين المفعّل"><Bars items={leadReady ? leads?.customerServices || [] : []}/></Panel>
      <Panel title="مصادر طلبات العملاء" desc="من وسوم UTM عند الإرسال، وقد تختلف عن قنوات GA4"><Bars items={leadReady ? leads?.customerSources || [] : []}/></Panel>
    </div>
    <Panel title="أحدث الطلبات" desc="الطلبات الفعلية خلال الفترة المختارة"
      extra={<Link href="/admin/leads" className="inline-flex items-center gap-2 rounded-xl bg-[#eaf2ff] px-3 py-2 text-xs font-bold text-[#1d66cd]">عرض كافة الطلبات <ArrowLeft size={14}/></Link>}>
      {leadReady && leads?.recent.length ? <div className="divide-y divide-[#edf1f6]">{leads.recent.map((l)=><div key={l.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
        <div className="flex min-w-0 items-center gap-3"><div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf2ff] font-black text-[#2672de]">{l.name.charAt(0)}</div>
        <div className="min-w-0"><strong className="block truncate text-sm text-[#173351]">{l.name}</strong><p className="mt-1 truncate text-xs text-slate-500">{l.service} · {dateTime(l.created_at)}</p></div></div>
        <span className={"rounded-full px-3 py-1 text-xs font-bold " + (l.status==="won"?"bg-emerald-50 text-emerald-700":l.status==="new"?"bg-amber-50 text-amber-700":"bg-blue-50 text-blue-700")}>{statusLabels[l.status] || l.status}</span>
      </div>)}</div> : <Empty message={leadReady ? "لا يوجد عملاء محتملون حتى الآن." : "لا يمكن تحميل قائمة العملاء حاليًا."}/>}
    </Panel>
    <div className="rounded-[22px] border border-[#dbe8fa] bg-[#edf5ff] p-5 text-sm leading-7 text-[#416186]">
      <p className="font-black text-[#163f79]">عن دقة البيانات والخصوصية</p>
      <p className="mt-1">الزيارات والأجهزة والدول ومعدل التفاعل مصدرها GA4 وتمثل الزوار الذين سمحوا بالقياس وفق إعدادات الموقع. لا نعرض أسماء الزوار أو عنوان IP أو تتبع حركة شخص بعينه. متوسط التفاعل لكل مشاهدة تقدير من مجموع زمن التفاعل ÷ مشاهدات الصفحة، وليس مدة الوجود الدقيقة لكل زيارة. بيانات العملاء مستقلة ومصدرها نظام التخزين المفعّل. {ga?.sampled ? "بعض تقارير GA4 تستخدم بيانات أخذ عينات." : ""}</p>
    </div>
  </div>;
}
