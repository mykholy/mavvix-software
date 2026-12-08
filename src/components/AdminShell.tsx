"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Activity, ArrowUpLeft, BarChart3, Inbox, LayoutDashboard, LogOut, Menu, ShieldCheck, X } from "lucide-react";

const items = [
  { href: "/admin/dashboard", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/admin/leads", label: "طلبات العملاء", icon: Inbox },
  { href: "/admin/dashboard#analytics", label: "تحليلات الزوار", icon: BarChart3 },
];
export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [error, setError] = useState("");
  const dialogRef=useRef<HTMLDialogElement>(null);
  const menuButtonRef=useRef<HTMLButtonElement>(null);
  const closeRef=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    const dialog=dialogRef.current;
    if(!dialog)return;
    if(!menu){
      if(dialog.open)dialog.close();
      return;
    }
    const desktop=window.matchMedia("(min-width:1024px)");
    if(desktop.matches){setMenu(false);return;}
    if(!dialog.open)dialog.showModal();
    closeRef.current?.focus({preventScroll:true});
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    const onResize=()=>{if(desktop.matches)setMenu(false);};
    desktop.addEventListener("change",onResize);
    return()=>{
      desktop.removeEventListener("change",onResize);
      document.body.style.overflow=previousOverflow;
      if(dialog.open)dialog.close();
      if(!desktop.matches)menuButtonRef.current?.focus({preventScroll:true});
    };
  },[menu]);
  function keepDialogFocus(event:React.KeyboardEvent<HTMLDialogElement>){
    if(event.key!=="Tab")return;
    const items=Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a[href],button:not([disabled])")).filter(el=>el.getClientRects().length>0);
    const first=items[0],last=items.at(-1);
    if(!first||!last)return;
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
  async function signOut() {
    try {
      const res = await fetch("/api/admin/session", { method: "DELETE" });
      if (!res.ok) throw new Error();
      window.location.assign("/admin/login");
    } catch { setError("تعذر تسجيل الخروج، حاول مرة أخرى."); }
  }
  function navigation(mobile:boolean){
    return (
      <div className="flex h-full min-h-0 flex-col overflow-y-auto p-5">
        <div className="flex items-center justify-between border-b border-white/10 px-2 pb-7 pt-3">
          <Link href="/admin/dashboard" onClick={()=>setMenu(false)} className="min-w-0">
            <Image src="/brand/logo-dark.png" alt="Mavvix Software" width={260} height={64} className="h-auto w-[160px]" priority/>
            <small className="mt-2 block text-[11px] text-slate-300">Business Command Center</small>
          </Link>
          {mobile && <button ref={closeRef} autoFocus className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-white/10 lg:hidden" aria-label="إغلاق القائمة" onClick={()=>setMenu(false)}><X size={22}/></button>}
        </div>
        <div className="px-3 pb-3 pt-8 text-[11px] font-bold tracking-wide text-[#8da7cc]">إدارة الشركة</div>
        <nav className="space-y-2" aria-label="التنقل في لوحة الإدارة">
          {items.map((item) => {
            const active = pathname === item.href.split("#")[0] && !item.href.includes("#");
            return <Link key={item.href} href={item.href} onClick={()=>setMenu(false)}
              aria-current={active ? "page" : undefined}
              className={"flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition " + (active ? "bg-[#206af1] text-white shadow-lg shadow-blue-950/30" : "text-slate-300 hover:bg-white/10 hover:text-white")}>
              <item.icon size={18} aria-hidden="true"/>{item.label}
            </Link>;
          })}
        </nav>
        <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#83f0dd]"><ShieldCheck size={16}/> مساحة خاصة ومحمية</div>
          <p className="mt-2 text-xs leading-6 text-slate-300">بيانات العملاء لا تظهر للعامة. تحليلات GA4 مجمّعة وتحترم موافقة الزوار.</p>
        </div>
        <button onClick={signOut} className="mt-5 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white"><LogOut size={17}/> تسجيل الخروج</button>
      </div>

    );
  }
  return <div className="min-h-dvh bg-[#f4f7fb] text-[#11213a]">
    <aside id="admin-desktop-navigation" className="fixed inset-y-0 right-0 z-40 hidden w-[264px] border-l border-white/10 bg-[#091a34] text-white lg:block" aria-label="قائمة الإدارة">
      {navigation(false)}
    </aside>
    <dialog ref={dialogRef} id="admin-navigation" aria-label="قائمة الإدارة" onCancel={event=>{event.preventDefault();setMenu(false);}} onClose={()=>setMenu(false)} onKeyDown={keepDialogFocus} onClick={event=>{if(event.target===event.currentTarget){const rect=event.currentTarget.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)setMenu(false);}}} className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(280px,calc(100vw-32px))] max-w-none overflow-hidden border-0 border-l border-white/10 bg-[#091a34] p-0 text-white backdrop:bg-black/50">
      {navigation(true)}
    </dialog>
    <div className="lg:mr-[264px]">
      <header className="sticky top-0 z-30 flex min-h-[76px] items-center justify-between gap-3 border-b border-[#e6eaf2] bg-white/95 px-4 backdrop-blur sm:px-8">
        <div className="flex items-center gap-3">
          <button ref={menuButtonRef} className="grid size-11 shrink-0 place-items-center rounded-xl border border-slate-200 lg:hidden" aria-controls="admin-navigation" aria-expanded={menu} aria-label="فتح القائمة" onClick={()=>setMenu(true)}><Menu size={21}/></button>
          <div><p className="text-sm font-black text-[#0d294f]">لوحة إدارة Mavvix</p><p className="mt-0.5 text-xs text-slate-500">متابعة الأداء والعملاء</p></div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 sm:inline-flex"><Activity size={13}/> لوحة الإدارة</span>
          <a href="/ar" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-[#1354a5] hover:bg-slate-50"><ArrowUpLeft size={14}/> الموقع</a>
        </div>
      </header>
      {error ? <p role="alert" className="mx-5 mt-4 rounded-lg bg-red-50 p-3 text-red-700">{error}</p> : null}
      <main tabIndex={-1} id="admin-main" className="mx-auto max-w-[1520px] px-4 py-6 sm:px-8 sm:py-8">{children}</main>
      <footer className="border-t border-slate-200 px-8 py-5 text-xs text-slate-400">© Mavvix Software · لوحة الإدارة الداخلية</footer>
    </div>
  </div>;
}
