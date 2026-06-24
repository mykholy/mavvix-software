"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/data/navigation";
import { getDictionary } from "@/data/dictionary";
import { localizePath, switchLocalePath, text } from "@/lib/i18n";
import { Locale } from "@/lib/types";
import { siteConfig } from "@/lib/site";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

type SiteHeaderProps = {
  locale: Locale;
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const dict = getDictionary(locale);
  const otherLocale = locale === "ar" ? "en" : "ar";
  const brandName = locale === "ar" ? "مافكس" : "Mavvix";
  const brandDescriptor = locale === "ar" ? "للبرمجيات" : "Software";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-surface-primary/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href={localizePath(locale, "/")} className="group flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-teal-400 text-sm font-black text-white shadow-[0_0_40px_rgba(37,99,235,0.35)]">
            M
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-wide text-white">{brandName}</span>
            <span className={`text-[11px] text-slate-400 ${locale === "ar" ? "font-bold" : "uppercase tracking-[0.22em]"}`}>
              {brandDescriptor}
            </span>
            <span className="sr-only">{locale === "ar" ? siteConfig.nameAr : siteConfig.name}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const href = localizePath(locale, item.href);
            const isActive = pathname === href;
            return (
              <Link
                key={item.href}
                href={href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {text(item.label, locale)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={switchLocalePath(pathname, otherLocale)}
            className="rounded-lg border border-white/10 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/[0.06]"
          >
            {otherLocale.toUpperCase()}
          </Link>
          <TrackedWhatsAppLink
            locale={locale}
            intent="general"
            source="header"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-teal-100"
          >
            {dict.common.quote}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </TrackedWhatsAppLink>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
          aria-label={dict.header.menu}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-surface-primary px-4 py-4 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={localizePath(locale, item.href)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-200 hover:bg-white/[0.06]"
                onClick={() => setIsOpen(false)}
              >
                {text(item.label, locale)}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Link
                href={switchLocalePath(pathname, otherLocale)}
                className="rounded-lg border border-white/10 px-4 py-3 text-center text-sm font-bold text-white"
                onClick={() => setIsOpen(false)}
              >
                {otherLocale.toUpperCase()}
              </Link>
              <TrackedWhatsAppLink
                locale={locale}
                intent="general"
                source="mobile_header"
                className="rounded-lg bg-white px-4 py-3 text-center text-sm font-bold text-slate-950"
              >
                {dict.common.quote}
              </TrackedWhatsAppLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
