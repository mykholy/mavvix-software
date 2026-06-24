import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getDictionary } from "@/data/dictionary";
import { localizePath, text } from "@/lib/i18n";
import { Locale, Service } from "@/lib/types";
import { IconBadge } from "@/components/IconBadge";

type ServiceCardProps = {
  service: Service;
  locale: Locale;
};

export function ServiceCard({ service, locale }: ServiceCardProps) {
  const dict = getDictionary(locale);

  return (
    <article className="group flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.045] p-5 transition hover:-translate-y-1 hover:border-teal-300/35 hover:bg-white/[0.07]">
      <IconBadge name={service.icon} />
      <h3 className="mt-5 text-xl font-bold text-white">{text(service.title, locale)}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-300">{text(service.shortDescription, locale)}</p>
      <ul className="mt-5 space-y-2">
        {text(service.outputs, locale).map((output) => (
          <li key={output} className="flex gap-2 text-sm text-slate-400">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-300" />
            <span>{output}</span>
          </li>
        ))}
      </ul>
      <Link
        href={localizePath(locale, service.href)}
        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-200 transition group-hover:text-white"
      >
        {dict.common.learnMore}
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </Link>
    </article>
  );
}
