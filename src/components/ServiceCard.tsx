import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { IconBadge } from "@/components/IconBadge";
import { getDictionary } from "@/data/dictionary";
import { localizePath, text } from "@/lib/i18n";
import type { Locale, Service } from "@/lib/types";
export function ServiceCard({service,locale}:{service:Service;locale:Locale}) {
 const dict=getDictionary(locale);
 return <article className="brand-card group flex h-full flex-col p-6 transition duration-200 hover:-translate-y-1 hover:shadow-xl">
  <IconBadge name={service.icon}/>
  <h3 className="mt-6 text-xl font-black leading-7">{text(service.title,locale)}</h3>
  <p className="brand-body mt-3 flex-1 text-sm">{text(service.shortDescription,locale)}</p>
  <ul className="mt-5 space-y-2">{text(service.outputs,locale).slice(0,3).map(item=><li key={item} className="flex gap-2 text-xs leading-6 text-[var(--ui-muted)]"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-500"/>{item}</li>)}</ul>
  <Link href={localizePath(locale,service.href)} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--ui-link)] hover:underline">{service.slug === "paid-ads" ? (locale === "ar" ? "قارن باقات الإعلانات" : "Compare advertising packages") : dict.common.learnMore}<ArrowUpRight size={16} aria-hidden="true"/></Link>
 </article>;
}
