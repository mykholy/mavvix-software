import { getDictionary } from "@/data/dictionary";
import { text } from "@/lib/i18n";
import type { ComparisonRow, Locale, PackagePlan } from "@/lib/types";
export function ComparisonTable({locale,plans,rows}:{locale:Locale;plans:PackagePlan[];rows:ComparisonRow[]}) {
 const dict=getDictionary(locale);
 return <div className="brand-card p-4 sm:p-6"><h3 className="mb-4 text-lg font-black">{dict.packages.comparison}</h3>
 <div className="overflow-x-auto"><table className="w-full min-w-[720px] border-collapse text-sm"><thead><tr>
  <th className="sticky start-0 z-10 rounded-s-lg bg-[var(--surface-deep)] p-3 text-start font-black">{dict.common.comparisonItem}</th>
  {plans.map(plan=><th key={plan.id} className="bg-[var(--surface-deep)] p-3 text-start font-black">{text(plan.title,locale)}{plan.isFeatured?<span className="ms-2 rounded-full bg-blue-600 px-2 py-1 text-[10px] text-white">{dict.common.mostPopular}</span>:null}</th>)}
 </tr></thead><tbody>{rows.map(row=><tr key={row.label.en} className="border-t border-[var(--card-border)]"><td className="sticky start-0 z-10 bg-[var(--surface-primary)] p-3 font-bold">{text(row.label,locale)}</td>{plans.map(plan=><td key={plan.id} className="p-3 text-[var(--ui-muted)]">{text(row.values[plan.id],locale)}</td>)}</tr>)}</tbody></table></div>
 </div>;
}
