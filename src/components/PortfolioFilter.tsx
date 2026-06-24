"use client";

import { useState } from "react";
import { caseModels, portfolioFilters } from "@/data/portfolio";
import { getDictionary } from "@/data/dictionary";
import { Locale } from "@/lib/types";
import { trackEvent } from "@/lib/tracking";
import { CaseModelCard } from "@/components/CaseModelCard";

type PortfolioFilterProps = {
  locale: Locale;
};

export function PortfolioFilter({ locale }: PortfolioFilterProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof portfolioFilters)[number]["id"]>("all");
  const dict = getDictionary(locale);
  const filteredModels =
    activeFilter === "all" ? caseModels : caseModels.filter((model) => model.category === activeFilter);

  return (
    <div>
      <div className="mb-8 rounded-xl border border-teal-300/20 bg-teal-300/[0.06] p-4 text-sm leading-7 text-teal-50">
        <strong>{dict.portfolio.label}: </strong>
        {dict.portfolio.honestNote}
      </div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {portfolioFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
              activeFilter === filter.id ? "bg-white text-slate-950" : "border border-white/10 text-slate-300 hover:bg-white/[0.06]"
            }`}
            onClick={() => {
              setActiveFilter(filter.id);
              trackEvent("portfolio_filter", { locale, filter: filter.id });
            }}
          >
            {filter.label[locale]}
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {filteredModels.map((model) => (
          <CaseModelCard key={model.id} model={model} locale={locale} />
        ))}
      </div>
    </div>
  );
}
