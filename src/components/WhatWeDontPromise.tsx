import { dontPromiseItems } from "@/data/sections";
import { getDictionary } from "@/data/dictionary";
import { Locale } from "@/lib/types";
import { SectionHeader } from "@/components/SectionHeader";

type WhatWeDontPromiseProps = {
  locale: Locale;
};

export function WhatWeDontPromise({ locale }: WhatWeDontPromiseProps) {
  const dict = getDictionary(locale);

  return (
    <section className="section-pad bg-surface-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title={dict.dontPromise.title} text={dict.dontPromise.text} />
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {dontPromiseItems.map((item) => (
            <div key={item.en} className="rounded-xl border border-white/10 bg-white/[0.045] p-4 text-sm leading-7 text-slate-200">
              {item[locale]}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
