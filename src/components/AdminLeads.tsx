"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Mail, Phone, RefreshCw, Search, ShieldCheck, UserRound, Inbox } from "lucide-react";

const states = { new: "جديد", contacted: "تم التواصل", qualified: "مؤهل", won: "تم الاتفاق", lost: "مغلق دون اتفاق" };
type Status = keyof typeof states;
type Lead = { id: string; lead_type: string; created_at: string; status: Status; data: {
  name: string; phone?: string; email?: string; requestedService?: string; need?: string;
  description?: string; brief?: string; agency?: string; budget?: string;
  preferredContact?: string; preferredChannel?: string;
  attribution?: { utmSource?: string; utmCampaign?: string; landingPage?: string }
} };
const dt = (date: string) => new Date(date).toLocaleString("ar-EG", { timeZone: "Africa/Cairo", dateStyle: "medium", timeStyle: "short" });

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function login(e: FormEvent) {
    e.preventDefault(); if (busy) return; setBusy(true); setError("");
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }),
      });
      if (!res.ok) throw new Error(res.status === 429 ? "محاولات كثيرة. حاول بعد 15 دقيقة." : res.status === 503 ? "لوحة الإدارة غير متاحة. راجع إعدادات التشغيل." : "كلمة المرور غير صحيحة.");
      setPassword(""); window.location.assign("/admin/dashboard");
    } catch (e) { setError(e instanceof Error ? e.message : "تعذر الاتصال"); }
    finally { setBusy(false); }
  }
  return <div className="flex min-h-dvh items-center justify-center bg-[#08182e] px-4 py-12">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#164e9a55,transparent_55%)]"/>
    <div className="relative w-full max-w-[430px] rounded-[26px] border border-white/15 bg-white p-7 shadow-[0_35px_80px_#0006] sm:p-10">
      <div className="mb-8 flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#227af6] to-[#0bcac6] text-2xl font-black text-white">M</span>
        <div><p className="text-lg font-black tracking-wide text-[#102d56]">MAVVIX</p><p className="text-xs font-semibold text-slate-500">Business Command Center</p></div>
      </div>
      <h1 className="text-2xl font-black text-[#112845]">مرحبًا بعودتك</h1>
      <p className="mt-2 text-sm leading-7 text-slate-500">سجّل الدخول لمتابعة الطلبات وإحصائيات الموقع.</p>
      <form onSubmit={login} className="mt-8">
        <label htmlFor="admin-password" className="text-sm font-bold text-[#233f65]">كلمة مرور المدير</label>
        <input id="admin-password" name="password" type="password" autoComplete="current-password" required maxLength={256}
          value={password} onChange={e=>setPassword(e.target.value)} placeholder="أدخل كلمة المرور"
          className="mt-2 block w-full rounded-xl border border-slate-200 bg-[#f8fafc] px-4 py-3.5 text-[#112845] outline-none focus:border-blue-500"/>
        {error ? <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
        <button disabled={busy} className="mt-6 w-full rounded-xl bg-[#1669ed] px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-[#0e56c9] disabled:opacity-50">
          {busy ? "جارٍ الدخول…" : "دخول لوحة التحكم"}
        </button>
      </form>
      <div className="mt-7 flex items-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-500"><ShieldCheck size={15} className="text-[#1baaa5]"/> دخول خاص ومؤمّن</div>
    </div>
  </div>;
}

export function AdminLeads() {
  const [rows, setRows] = useState<Lead[]>([]);
  const [status, setStatus] = useState("");
  const [kind, setKind] = useState("");
  const [offset, setOffset] = useState(0);
  const [search, setSearch] = useState("");
  const [hasMore, setHasMore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState("");
  const load = useCallback(async () => {
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/admin/leads?status=" + encodeURIComponent(status) + "&kind=" + encodeURIComponent(kind) + "&offset=" + offset, { cache: "no-store" });
      if (res.status === 401) { window.location.assign("/admin/login"); return; }
      if (!res.ok) throw new Error("تعذر تحميل طلبات العملاء. حاول مرة أخرى.");
      const result = await res.json(); setRows(result.data); setHasMore(result.hasMore);
    } catch (e) { setRows([]); setHasMore(false); setError(e instanceof Error ? e.message : "تعذر الاتصال"); }
    finally { setBusy(false); }
  }, [status, kind, offset]);
  useEffect(() => { void load(); }, [load]);
  const visible = useMemo(() => {
    const q = search.trim().toLocaleLowerCase();
    if (!q) return rows;
    return rows.filter((row) => [row.id,row.data.name,row.data.phone,row.data.email,row.data.requestedService,row.data.need,row.data.agency]
      .some((v)=>v?.toLocaleLowerCase().includes(q)));
  }, [rows,search]);

  async function change(id: string, next: Status) {
    setSaving(id); setError("");
    try {
      const res = await fetch("/api/admin/leads", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status: next }) });
      if (res.status === 401) { window.location.assign("/admin/login"); return; }
      if (!res.ok) throw new Error("لم يتم حفظ الحالة. حاول مرة أخرى.");
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "تعذر الاتصال"); }
    finally { setSaving(""); }
  }
  return <div className="space-y-7">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div><div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eaf2ff] px-3 py-1.5 text-xs font-bold text-[#165fbd]"><Inbox size={14}/> CRM · العملاء المحتملون</div>
        <h1 className="text-3xl font-black text-[#102744]">طلبات العملاء</h1>
        <p className="mt-2 text-sm leading-7 text-slate-500">تابع الاستفسارات، حدّث حالة كل فرصة، وتواصل مع العملاء.</p>
      </div>
      <Link href="/admin/dashboard" className="inline-flex items-center gap-2 rounded-xl border border-[#cbdcf2] bg-white px-4 py-3 text-sm font-bold text-[#1765cc] hover:bg-blue-50">العودة للإحصائيات <ArrowLeft size={16}/></Link>
    </div>
    <div className="grid gap-3 rounded-[22px] border border-[#e3eaf3] bg-white p-5 shadow-sm lg:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
      <label className="relative block">
        <span className="sr-only">ابحث في الطلبات المعروضة</span>
        <Search size={17} className="pointer-events-none absolute right-3 top-3.5 text-slate-400"/>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث في الطلبات المعروضة بالاسم أو الهاتف أو الخدمة…"
          className="w-full rounded-xl border border-slate-200 bg-[#f8fafc] py-3 pr-10 pl-4 text-sm text-[#132b4b]"/>
        <small className="mt-1 block text-[11px] text-slate-400">البحث داخل الصفحة الحالية (50 طلبًا كحد أقصى).</small>
      </label>
      <label className="text-xs font-bold text-slate-600">نوع الطلب
        <select value={kind} onChange={e=>{setKind(e.target.value);setOffset(0);setSearch("");}} className="mt-1 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#132b4b]">
          <option value="">جميع الطلبات</option><option value="customer">عملاء الخدمات</option><option value="referral">مسوقون بالعمولة</option><option value="agency">شركاء الوكالات</option>
        </select>
      </label>
      <label className="text-xs font-bold text-slate-600">الحالة
        <select value={status} onChange={e=>{setStatus(e.target.value);setOffset(0);setSearch("");}}
          className="mt-1 block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#132b4b]">
          <option value="">كل الحالات</option>{Object.entries(states).map(([key,title])=><option key={key} value={key}>{title}</option>)}
        </select>
      </label>
      <div className="flex flex-wrap items-end gap-2">
        <button onClick={()=>void load()} disabled={busy} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#1765cc] disabled:opacity-50"><RefreshCw size={16}/> تحديث</button>
        <a href={"/api/admin/leads?format=csv&status="+encodeURIComponent(status)+"&kind="+encodeURIComponent(kind)+"&offset="+offset} className="inline-flex items-center gap-2 rounded-xl bg-[#1769ed] px-4 py-3 text-sm font-bold text-white hover:bg-[#095bd2]"><Download size={16}/> تصدير CSV</a>
      </div>
    </div>
    {error ? <p role="alert" className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">{error}</p> : null}
    {busy ? <p role="status" className="rounded-xl bg-blue-50 p-4 text-sm text-blue-800">جارٍ تحميل الطلبات…</p> : null}
    {!busy && !error && !visible.length ? <div className="rounded-[22px] border border-dashed border-[#c9d8e9] bg-white p-12 text-center">
      <Inbox size={35} className="mx-auto text-[#9baecc]"/><p className="mt-4 font-bold text-[#224465]">{search ? "لا توجد نتائج مطابقة في هذه الصفحة." : "لا توجد طلبات بهذه الحالة حاليًا."}</p>
    </div> : null}
    <div className="grid gap-4 xl:grid-cols-2">{visible.map(row=><article key={row.id} className="min-w-0 rounded-[22px] border border-[#e2e9f3] bg-white p-5 shadow-[0_7px_22px_#122a4e08] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#e9f2ff] text-[#1a6ae2]"><UserRound size={22}/></span>
          <div className="min-w-0"><h2 className="truncate text-lg font-black text-[#183456]">{row.data.name}</h2><p className="mt-1 text-xs text-slate-500">{dt(row.created_at)} · {row.lead_type==="partner"?"شريك وكالة":row.data.requestedService==="Referral partner application"?"مسوق بالعمولة":"طلب خدمة"}</p></div>
        </div>
        <label className="text-xs font-bold text-slate-500">الحالة
          <select value={row.status} aria-label={"حالة طلب "+row.data.name} disabled={busy||saving===row.id}
            onChange={e=>void change(row.id,e.target.value as Status)}
            className="mt-1 block rounded-xl border border-[#d8e3f2] bg-[#f4f8fe] px-3 py-2 text-sm font-semibold text-[#1a559f] disabled:opacity-50">
            {Object.entries(states).map(([key,title])=><option key={key} value={key}>{title}</option>)}
          </select>
        </label>
      </div>
      <dl className="mt-5 grid gap-4 rounded-xl bg-[#f6f9fd] p-4 text-sm sm:grid-cols-2">
        <div className="min-w-0"><dt className="mb-1 text-xs font-semibold text-slate-500">الهاتف</dt><dd dir="ltr" className="break-all text-right font-semibold text-[#193c6a]">{row.data.phone ? <a href={"tel:"+row.data.phone} className="inline-flex items-center gap-1.5 hover:text-blue-700"><Phone size={14}/>{row.data.phone}</a> : "—"}</dd></div>
        <div className="min-w-0"><dt className="mb-1 text-xs font-semibold text-slate-500">الإيميل</dt><dd className="break-all font-semibold text-[#193c6a]">{row.data.email ? <a href={"mailto:"+row.data.email} className="inline-flex items-center gap-1.5 hover:text-blue-700"><Mail size={14}/>{row.data.email}</a> : "—"}</dd></div>
        <div><dt className="mb-1 text-xs font-semibold text-slate-500">الخدمة</dt><dd className="font-semibold text-[#193c6a]">{row.data.requestedService||row.data.need||"—"}</dd></div>
        <div><dt className="mb-1 text-xs font-semibold text-slate-500">الميزانية</dt><dd className="font-semibold text-[#193c6a]">{row.data.budget||"غير محددة"}</dd></div>
        <div><dt className="mb-1 text-xs font-semibold text-slate-500">المصدر</dt><dd>{row.data.attribution?.utmSource||"مباشر أو غير معروف"}</dd></div>
        <div><dt className="mb-1 text-xs font-semibold text-slate-500">الحملة</dt><dd>{row.data.attribution?.utmCampaign||"—"}</dd></div>
      </dl>
      <div className="mt-4"><p className="mb-2 text-xs font-bold text-[#183a65]">تفاصيل الطلب</p><p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">{row.data.description||row.data.brief||"لم يُقدَّم وصف."}</p></div>
      <p dir="ltr" className="mt-5 truncate border-t border-slate-100 pt-3 text-[11px] text-slate-400" title={row.id}>{row.id}</p>
    </article>)}</div>
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#e4eaf2] bg-white px-5 py-4">
      <p className="text-sm text-slate-500">الصفحة {offset/50+1} · عرض {visible.length} من {rows.length} طلبًا بهذه الصفحة</p>
      <nav aria-label="صفحات الطلبات" className="flex items-center gap-2">
        <button disabled={offset===0||busy} onClick={()=>{setOffset(x=>Math.max(0,x-50));setSearch("");}} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-bold disabled:opacity-40">السابق</button>
        <button disabled={!hasMore||busy} onClick={()=>{setOffset(x=>x+50);setSearch("");}} className="rounded-lg bg-[#1769ed] px-4 py-2 text-sm font-bold text-white disabled:opacity-40">التالي</button>
      </nav>
    </div>
  </div>;
}
