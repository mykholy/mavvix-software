import { beforeWeStartItems } from "@/data/sections";
import { getDictionary } from "@/data/dictionary";
import { Locale } from "@/lib/types";

type BeforeWeStartProps = {
  locale: Locale;
};

export function BeforeWeStart({ locale }: BeforeWeStartProps) {
  const dict = getDictionary(locale);

  return (
    <section className="section-pad bg-surface-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-300">{dict.before.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold text-white">{dict.before.title}</h2>
            <p className="mt-4 text-base leading-8 text-slate-300">{dict.before.text}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {beforeWeStartItems.map((item) => (
              <div key={item.en} className="rounded-lg border border-white/10 bg-surface-primary/70 px-4 py-3 text-sm font-semibold text-slate-200">
                {item[locale]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
