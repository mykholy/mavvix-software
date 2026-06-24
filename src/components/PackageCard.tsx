import { ArrowUpRight, CheckCircle2, Clock3, XCircle } from "lucide-react";
import { getDictionary } from "@/data/dictionary";
import { text } from "@/lib/i18n";
import { Locale, PackagePlan } from "@/lib/types";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";

type PackageCardProps = {
  plan: PackagePlan;
  locale: Locale;
};

export function PackageCard({ plan, locale }: PackageCardProps) {
  const dict = getDictionary(locale);

  return (
    <article
      className={`relative flex h-full flex-col rounded-xl border p-5 ${
        plan.isFeatured
          ? "border-teal-300/50 bg-teal-300/[0.08] shadow-[0_0_60px_rgba(20,184,166,0.14)]"
          : "border-white/10 bg-white/[0.045]"
      }`}
    >
      {plan.isFeatured ? (
        <span className="absolute top-4 rounded-full bg-teal-300 px-3 py-1 text-xs font-black text-slate-950 ltr:right-4 rtl:left-4">
          {dict.common.mostPopular}
        </span>
      ) : null}
      <h3 className="pe-24 text-xl font-black text-white">{text(plan.title, locale)}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{text(plan.description, locale)}</p>
      <p className="mt-5 text-2xl font-black text-white">{text(plan.price, locale)}</p>
      <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/10 bg-surface-primary/60 px-3 py-2 text-sm text-slate-200">
        <Clock3 aria-hidden="true" className="size-4 text-teal-300" />
        {text(plan.timeline, locale)}
      </div>

      <ListBlock title={dict.common.included} items={text(plan.included, locale)} icon="check" />
      <ListBlock title={dict.common.excluded} items={text(plan.excluded, locale)} icon="x" muted />
      <ListBlock title={dict.common.requiredFromClient} items={text(plan.requiredFromClient, locale)} icon="check" compact />

      <TrackedWhatsAppLink
        locale={locale}
        intent={plan.whatsappIntent}
        source={`package_${plan.id}`}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-teal-100"
      >
        {dict.common.talkWhatsapp}
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </TrackedWhatsAppLink>
    </article>
  );
}

function ListBlock({
  title,
  items,
  icon,
  muted = false,
  compact = false,
}: {
  title: string;
  items: string[];
  icon: "check" | "x";
  muted?: boolean;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "mt-5" : "mt-6"}>
      <h4 className="text-sm font-black text-white">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className={`flex gap-2 text-sm leading-6 ${muted ? "text-slate-400" : "text-slate-300"}`}>
            {icon === "check" ? (
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-teal-300" />
            ) : (
              <XCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-slate-500" />
            )}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
