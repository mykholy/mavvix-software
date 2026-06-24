import { successMetrics } from "@/data/sections";
import { getDictionary } from "@/data/dictionary";
import { Locale } from "@/lib/types";
import { SectionHeader } from "@/components/SectionHeader";

type MetricsSectionProps = {
  locale: Locale;
};

export function MetricsSection({ locale }: MetricsSectionProps) {
  const dict = getDictionary(locale);

  return (
    <section className="section-pad bg-surface-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title={dict.home.metricsTitle} text={dict.home.metricsText} align="center" />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {successMetrics.map((metric) => (
            <div key={metric.en} className="rounded-xl border border-white/10 bg-white/[0.045] p-4 text-center text-sm font-bold text-slate-200">
              {metric[locale]}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
