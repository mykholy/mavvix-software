import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/data/dictionary";
import { localizePath } from "@/lib/i18n";
import { Locale } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

export function Hero({ locale }: {locale: Locale}) {
  const dict = getDictionary(locale);
  const ar = locale === "ar";
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#070d17]">
      <div className="pointer-events-none absolute -top-44 start-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-teal-500/[0.07] blur-[120px]" aria-hidden="true"/>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-9 lg:px-8 lg:py-24">
        <div>
          <p className="inline-flex items-center rounded-full border border-teal-300/25 bg-teal-300/[0.07] px-4 py-2 text-xs font-bold tracking-wide text-teal-200">{dict.home.eyebrow}</p>
          <h1 className="mt-7 max-w-3xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl xl:text-[3.5rem]">{dict.home.headline}</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{dict.home.subheadline}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <TrackedWhatsAppLink locale={locale} intent="software" source="hero_primary" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-300 px-6 py-3 text-sm font-black text-slate-950 transition hover:bg-teal-200">{dict.common.startNow}<ArrowUpRight className="size-4" aria-hidden="true"/></TrackedWhatsAppLink>
            <Link href={localizePath(locale,"/offers")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">{ar?"شاهد عروض التنفيذ والأسعار":"Explore scoped offers & prices"}</Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {dict.home.trust.map(item=><div key={item} className="flex items-start gap-2 text-sm leading-6 text-slate-300"><CheckCircle2 className="mt-1 size-4 shrink-0 text-teal-300" aria-hidden="true"/>{item}</div>)}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/15 to-teal-400/10 blur-2xl" aria-hidden="true"/>
          <Image src="/visuals/hero-workflow.svg" alt={ar?"تصميم توضيحي لتدفق العمل والمهام والتكاملات في نظام إداري":"Illustrative business workflow with delivery stages, integrations and reporting"} width={1440} height={900} priority sizes="(max-width: 1024px) 100vw, 49vw" className="relative h-auto w-full rounded-2xl border border-white/15 shadow-[0_26px_85px_rgba(0,0,0,0.4)]"/>
          <p className="relative mt-3 text-center text-xs text-slate-500">{ar?"تصميم توضيحي لطريقة تنظيم الأنظمة — ليس لقطة من مشروع عميل":"Concept illustration of our delivery approach — not a client screenshot"}</p>
        </div>
      </div>
    </section>
  );
}
