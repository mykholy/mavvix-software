"use client";
import { FormEvent, useCallback, useEffect, useState } from "react";
const states = { new: "جديد", contacted: "تم التواصل", qualified: "مؤهل", won: "تم الاتفاق", lost: "مغلق دون اتفاق" };
type Status = keyof typeof states;
type Lead = { id: string; lead_type: string; created_at: string; status: Status; data: { name: string; phone?: string; email?: string; requestedService?: string; need?: string; description?: string; brief?: string; agency?: string; budget?: string; preferredContact?: string; preferredChannel?: string; attribution?: { utmSource?: string; utmCampaign?: string; landingPage?: string } } };
export function AdminLogin() {
  const [password, setPassword] = useState(""); const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  async function login(e: FormEvent) {
    e.preventDefault(); if (busy) return; setBusy(true); setError("");
    try {
      const res = await fetch("/api/admin/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      if (!res.ok) throw new Error(res.status === 429 ? "محاولات كثيرة. حاول بعد 15 دقيقة." : res.status === 503 ? "لوحة الإدارة غير متاحة حاليًا. راجع إعدادات التشغيل." : "تعذر الدخول. راجع كلمة المرور.");
      setPassword(""); window.location.assign("/admin/leads");
    } catch (e) { setError(e instanceof Error ? e.message : "تعذر الاتصال"); }
    finally { setBusy(false); }
  }
  return <form onSubmit={login} className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
    <p className="text-sm font-bold text-blue-700">Mavvix Software</p><h1 className="mt-3 text-2xl font-black">إدارة طلبات العملاء</h1>
    <label className="mt-6 block font-bold">كلمة المرور<input name="password" type="password" autoComplete="current-password" required maxLength={256} value={password} onChange={e => setPassword(e.target.value)} className="mt-2 block w-full rounded-lg border border-slate-300 p-3" /></label>
    {error ? <p role="alert" className="mt-4 text-red-700">{error}</p> : null}
    <button disabled={busy} className="mt-6 w-full rounded-lg bg-blue-700 px-5 py-3 font-bold text-white disabled:opacity-50">{busy ? "جارٍ الدخول…" : "تسجيل الدخول"}</button>
  </form>;
}
export function AdminLeads() {
  const [rows, setRows] = useState<Lead[]>([]); const [status, setStatus] = useState(""); const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState(""); const [saving, setSaving] = useState("");
  const load = useCallback(async () => {
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/admin/leads?status=" + encodeURIComponent(status) + "&offset=" + offset, { cache: "no-store" });
      if (res.status === 401) { window.location.assign("/admin/login"); return; }
      if (!res.ok) throw new Error("تعذر تحميل العملاء. حاول مرة أخرى.");
      const result = await res.json(); setRows(result.data); setHasMore(result.hasMore);
    } catch (e) { setRows([]); setHasMore(false); setError(e instanceof Error ? e.message : "تعذر الاتصال"); }
    finally { setBusy(false); }
  }, [status, offset]);
  useEffect(() => { void load(); }, [load]);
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
  async function logout() {
    try { const res = await fetch("/api/admin/session", { method: "DELETE" }); if (!res.ok) throw new Error(); window.location.assign("/admin/login"); }
    catch { setError("تعذر تسجيل الخروج. حاول مرة أخرى."); }
  }
  return <>
    <header className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm font-bold text-blue-700">Mavvix Software</p><h1 className="mt-2 text-3xl font-black">طلبات العملاء</h1></div><button onClick={logout} className="rounded-lg border border-slate-300 bg-white px-4 py-2">تسجيل الخروج</button></header>
    <div className="mt-7 flex flex-wrap items-center gap-3"><label>الحالة <select value={status} onChange={e => { setStatus(e.target.value); setOffset(0); }} className="rounded-lg border border-slate-300 bg-white p-2"><option value="">كل الحالات</option>{Object.entries(states).map(([key, title]) => <option value={key} key={key}>{title}</option>)}</select></label><button onClick={() => void load()} disabled={busy} className="rounded-lg border border-slate-300 bg-white px-4 py-2">تحديث</button><a href={"/api/admin/leads?format=csv&status=" + encodeURIComponent(status) + "&offset=" + offset} className="rounded-lg bg-blue-700 px-4 py-2 text-white">تصدير هذه الصفحة CSV</a></div>
    {error ? <p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-red-700">{error}</p> : null}
    {busy ? <p role="status" className="mt-6">جارٍ التحميل…</p> : !error && !rows.length ? <p className="mt-6 rounded-xl bg-white p-8">لا توجد طلبات بهذه الحالة حتى الآن.</p> : null}
    <div className="mt-6 grid gap-4">{rows.map(row => <article key={row.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap justify-between gap-4"><div><h2 className="text-xl font-bold">{row.data.name}</h2><p className="mt-1 text-sm text-slate-600">{new Date(row.created_at).toLocaleString("ar-EG", { timeZone: "Africa/Cairo" })} · {row.lead_type === "partner" ? "شراكة وكالة" : "طلب خدمة"}</p><p className="mt-1 break-all text-xs text-slate-500" dir="ltr">{row.id}</p></div><label className="text-sm">حالة الطلب<select aria-label={"حالة طلب " + row.data.name} value={row.status} disabled={saving === row.id || busy} onChange={e => void change(row.id, e.target.value as Status)} className="ms-2 rounded-lg border border-slate-300 p-2">{Object.entries(states).map(([key, title]) => <option value={key} key={key}>{title}</option>)}</select></label></div>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2"><div><dt className="font-bold">الهاتف</dt><dd dir="ltr" className="text-start">{row.data.phone || "—"}</dd></div><div><dt className="font-bold">البريد</dt><dd dir="ltr" className="break-all text-start">{row.data.email || "—"}</dd></div><div><dt className="font-bold">الخدمة</dt><dd>{row.data.requestedService || row.data.need}</dd></div><div><dt className="font-bold">الميزانية</dt><dd>{row.data.budget || "غير محددة"}</dd></div><div><dt className="font-bold">المصدر / الحملة</dt><dd>{row.data.attribution?.utmSource || "مباشر"} / {row.data.attribution?.utmCampaign || "—"}</dd></div><div><dt className="font-bold">التواصل المفضل</dt><dd>{row.data.preferredContact || row.data.preferredChannel || "—"}</dd></div></dl>
      <p className="mt-4 whitespace-pre-wrap break-words border-t border-slate-100 pt-4 text-sm leading-7">{row.data.description || row.data.brief}</p>
    </article>)}</div>
    <nav aria-label="صفحات العملاء" className="mt-6 flex items-center gap-4"><button disabled={offset === 0 || busy} onClick={() => setOffset(x => Math.max(0, x - 50))} className="rounded-lg border border-slate-300 bg-white p-3 disabled:opacity-40">السابق</button><span>صفحة {offset / 50 + 1}</span><button disabled={!hasMore || busy} onClick={() => setOffset(x => x + 50)} className="rounded-lg border border-slate-300 bg-white p-3 disabled:opacity-40">التالي</button></nav>
  </>;
}
