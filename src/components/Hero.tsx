import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { getDictionary } from "@/data/dictionary";
import { localizePath } from "@/lib/i18n";
import { Locale } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

type HeroProps = {
  locale: Locale;
};

export function Hero({ locale }: HeroProps) {
  const dict = getDictionary(locale);

  return (
    <section className="relative overflow-hidden bg-[#070b12]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.28),transparent_34%),radial-gradient(circle_at_75%_15%,rgba(20,184,166,0.18),transparent_26%)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1 text-sm font-semibold text-teal-200">
            {dict.home.eyebrow}
          </p>
          <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            {dict.home.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-300">{dict.home.subheadline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackedWhatsAppLink
              locale={locale}
              intent="general"
              source="hero_primary"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-4 text-sm font-black text-slate-950 transition hover:bg-teal-100"
            >
              {dict.common.startNow}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </TrackedWhatsAppLink>
            <Link
              href={localizePath(locale, "/packages")}
              className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-4 text-sm font-bold text-white transition hover:border-white/30 hover:bg-white/[0.06]"
            >
              {dict.common.viewPackages}
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {dict.home.trust.map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-teal-300" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur">
            <div className="rounded-xl border border-white/10 bg-[#0b1220] p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">Mavvix Growth OS</p>
                  <p className="text-xs text-slate-500">Website • Store • Social • WhatsApp</p>
                </div>
                <span className="rounded-full bg-teal-300/10 px-3 py-1 text-xs font-bold text-teal-200">
                  Live scope
                </span>
              </div>
              <div className="grid gap-3">
                {[
                  ["01", "Lead source", "WhatsApp + form tracking"],
                  ["02", "Offer clarity", "Packages and add-ons"],
                  ["03", "Order journey", "Mobile-first flow"],
                  ["04", "Measurement", "Conversion events"],
                ].map(([number, title, value]) => (
                  <div key={number} className="grid grid-cols-[auto_1fr] gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-3">
                    <span className="flex size-9 items-center justify-center rounded-md bg-blue-500/15 text-xs font-black text-blue-200">
                      {number}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{title}</p>
                      <p className="text-xs text-slate-400">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -right-2 hidden rounded-xl border border-white/10 bg-white p-4 text-slate-950 shadow-2xl sm:block rtl:-left-2 rtl:right-auto">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Conversion path</p>
            <p className="mt-1 text-2xl font-black">WhatsApp first</p>
          </div>
        </div>
      </div>
    </section>
  );
}
