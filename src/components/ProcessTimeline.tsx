import { processSteps } from "@/data/sections";
import { text } from "@/lib/i18n";
import { Locale } from "@/lib/types";

type ProcessTimelineProps = {
  locale: Locale;
};

export function ProcessTimeline({ locale }: ProcessTimelineProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((step, index) => (
        <article key={step.title.en} className="rounded-xl border border-white/10 bg-white/[0.045] p-5">
          <span className="text-sm font-black text-teal-300">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 text-lg font-bold text-white">{text(step.title, locale)}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{text(step.description, locale)}</p>
        </article>
      ))}
    </div>
  );
}
