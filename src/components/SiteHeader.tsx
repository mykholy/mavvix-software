"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X, Globe2 } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/data/navigation";
import { getDictionary } from "@/data/dictionary";
import { localizePath, switchLocalePath, text } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { ThemeToggle } from "@/components/ThemeToggle";

export function SiteHeader({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dict = getDictionary(locale);
  const otherLocale: Locale = locale === "ar" ? "en" : "ar";
  const navigation = navItems.filter(item=>["/","/services","/solutions","/portfolio","/offers","/insights","/partners"].includes(item.href));

  return (
    <header className="brand-header sticky top-0 z-50 border-b backdrop-blur-xl">
      <div className="mx-auto flex min-h-[84px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href={localizePath(locale,"/")} aria-label={locale==="ar"?"مافكس للبرمجيات - الرئيسية":"Mavvix Software - Home"} className="flex shrink-0 items-center gap-2.5">
          <span className="relative inline-flex shrink-0 items-center" aria-hidden="true">
            <Image src="/brand/logo-light.png" alt="" width={260} height={64} priority className="brand-logo-light h-auto w-[174px] sm:w-[204px]" />
            <Image src="/brand/logo-dark.png" alt="" width={260} height={64} className="brand-logo-dark h-auto w-[174px] sm:w-[204px]" />
          </span>
        </Link>
        <nav aria-label={locale==="ar"?"التنقل الرئيسي":"Main navigation"} className="hidden items-center gap-1 xl:flex">
          {navigation.map(item=>{
            const href=localizePath(locale,item.href);
            const active=pathname===href||(item.href!=="/" && pathname.startsWith(href+"/"));
            return <Link key={item.href} href={href} aria-current={active?"page":undefined} className="brand-nav-link rounded-lg px-3 py-2 text-sm font-semibold">{text(item.label,locale)}</Link>;
          })}
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <ThemeToggle locale={locale}/>
          <Link href={switchLocalePath(pathname,otherLocale)} hrefLang={otherLocale} className="theme-toggle inline-flex h-10 min-w-12 items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-black" aria-label={locale==="ar"?"Switch to English":"التبديل إلى العربية"}>
            <Globe2 size={16} aria-hidden="true"/>{otherLocale.toUpperCase()}
          </Link>
          <Link href={localizePath(locale,"/contact")} className="brand-button whitespace-nowrap">{dict.common.quote}<ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle locale={locale}/>
          <button type="button" aria-label={dict.header.menu} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)} className="theme-toggle inline-flex size-10 items-center justify-center rounded-xl">{open?<X size={20}/>:<Menu size={20}/>}</button>
        </div>
      </div>
      {open ? <div id="mobile-navigation" className="border-t border-[var(--card-border)] bg-[var(--surface-primary)] px-4 py-4 shadow-xl xl:hidden">
        <nav aria-label={locale==="ar"?"قائمة الجوال":"Mobile menu"} className="mx-auto flex max-w-7xl flex-col gap-1">
          {navItems.map(item=><Link key={item.href} href={localizePath(locale,item.href)} className="brand-nav-link rounded-lg px-3 py-3 text-sm font-bold" onClick={()=>setOpen(false)}>{text(item.label,locale)}</Link>)}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link href={switchLocalePath(pathname,otherLocale)} hrefLang={otherLocale} className="brand-button-outline text-center" onClick={()=>setOpen(false)}>{otherLocale.toUpperCase()}</Link>
            <Link href={localizePath(locale,"/contact")} className="brand-button text-center" onClick={()=>setOpen(false)}>{dict.common.quote}</Link>
          </div>
        </nav>
      </div> : null}
    </header>
  );
}
