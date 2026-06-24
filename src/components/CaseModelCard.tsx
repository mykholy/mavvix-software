import { getDictionary } from "@/data/dictionary";
import { text } from "@/lib/i18n";
import { CaseModel, Locale } from "@/lib/types";

type CaseModelCardProps = {
  model: CaseModel;
  locale: Locale;
};

export function CaseModelCard({ model, locale }: CaseModelCardProps) {
  const dict = getDictionary(locale);

  return (
    <article className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.045]">
      <div className="relative aspect-[16/10] border-b border-white/10 bg-[radial-gradient(circle_at_25%_20%,rgba(37,99,235,0.34),transparent_28%),linear-gradient(135deg,#0b1220,#111827)] p-4">
        <div className="h-full rounded-lg border border-white/10 bg-white/[0.06] p-3">
          <div className="mb-3 h-3 w-24 rounded-full bg-white/20" />
          <div className="grid h-[calc(100%-24px)] grid-cols-[0.8fr_1.2fr] gap-3">
            <div className="rounded-md bg-teal-300/20" />
            <div className="space-y-2">
              <div className="h-3 rounded bg-white/20" />
              <div className="h-3 w-4/5 rounded bg-white/10" />
              <div className="h-16 rounded bg-blue-500/20" />
            </div>
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-black text-white">{text(model.title, locale)}</h3>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-teal-200">
            {text(model.serviceType, locale)}
          </span>
        </div>
        <CaseLine label={dict.common.problem} value={text(model.problem, locale)} />
        <CaseLine label={dict.common.solution} value={text(model.solution, locale)} />
        <CaseLine label={dict.common.result} value={text(model.result, locale)} />
        <div className="mt-4 flex flex-wrap gap-2">
          {text(model.servicesUsed, locale).map((service) => (
            <span key={service} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-slate-300">
              {service}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function CaseLine({ label, value }: { label: string; value: string }) {
  return (
    <p className="mt-4 text-sm leading-7 text-slate-300">
      <span className="font-bold text-white">{label}: </span>
      {value}
    </p>
  );
}
