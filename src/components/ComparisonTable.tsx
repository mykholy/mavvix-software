import { getDictionary } from "@/data/dictionary";
import { text } from "@/lib/i18n";
import { ComparisonRow, Locale, PackagePlan } from "@/lib/types";

type ComparisonTableProps = {
  locale: Locale;
  plans: PackagePlan[];
  rows: ComparisonRow[];
};

export function ComparisonTable({ locale, plans, rows }: ComparisonTableProps) {
  const dict = getDictionary(locale);

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.045] p-3 sm:p-4">
      <h3 className="mb-4 px-1 text-lg font-black text-white">{dict.packages.comparison}</h3>
      <div className="overflow-x-auto">
        <table className="min-w-[720px] w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 rounded-s-lg bg-[#101827] p-3 text-start font-black text-slate-200 rtl:left-auto rtl:right-0">
                {locale === "ar" ? "المعيار" : "Item"}
              </th>
              {plans.map((plan) => (
                <th key={plan.id} className="bg-[#101827] p-3 text-start font-black text-white">
                  <span>{text(plan.title, locale)}</span>
                  {plan.isFeatured ? (
                    <span className="ms-2 rounded-full bg-teal-300 px-2 py-0.5 text-[10px] font-black text-slate-950">
                      {dict.common.mostPopular}
                    </span>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label.en} className="border-t border-white/10">
                <td className="sticky left-0 z-10 bg-[#0b1220] p-3 font-bold text-slate-200 rtl:left-auto rtl:right-0">
                  {text(row.label, locale)}
                </td>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-3 text-slate-300">
                    {text(row.values[plan.id], locale)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
