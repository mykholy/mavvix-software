import { authenticated } from "@/lib/leads/auth.mjs";
import { getStore } from "@/lib/leads/store.mjs";
import type { StoredLead } from "@/lib/leads/store.mjs";
import { json } from "@/lib/leads/http.mjs";
import { getGa4Report } from "@/lib/ga4.mjs";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const leadStatuses = ["new", "contacted", "qualified", "won", "lost"] as const;
type LeadStatus = (typeof leadStatuses)[number];
type Counter = Record<string, number>;

function aggregate(rows: StoredLead[], days: number, incomplete: boolean) {
  const cutoff = Date.now() - (days - 1) * 86400000;
  const fromDate = new Date(cutoff).toISOString().slice(0, 10);
  const current = rows.filter((row) => row.created_at.slice(0, 10) >= fromDate);
  const statuses: Record<LeadStatus, number> = {
    new: 0, contacted: 0, qualified: 0, won: 0, lost: 0,
  };
  const kindCounts={customer:0,referral:0,agency:0};
  const customerStatuses: Record<LeadStatus,number>={new:0,contacted:0,qualified:0,won:0,lost:0};
  const daily: Counter = Object.create(null);
  const sources: Counter = Object.create(null);
  const services: Counter = Object.create(null);
  const customerSources: Counter = Object.create(null);
  const customerServices: Counter = Object.create(null);

  for (const lead of current) {
    const kind=lead.lead_type==="partner"?"agency":lead.data.requestedService==="Referral partner application"?"referral":"customer";
    kindCounts[kind]++;
    if (leadStatuses.includes(lead.status as LeadStatus)) {
      statuses[lead.status as LeadStatus] += 1;
      if(kind==="customer")customerStatuses[lead.status as LeadStatus]++;
    }
    const date = lead.created_at.slice(0, 10);
    daily[date] = (daily[date] ?? 0) + 1;
    const source = lead.data.attribution?.utmSource || "direct / unknown";
    const service = lead.data.requestedService || lead.data.need || "غير محدد";
    sources[source] = (sources[source] ?? 0) + 1;
    services[service] = (services[service] ?? 0) + 1;
    if(kind==="customer"){
      customerSources[source]=(customerSources[source]??0)+1;
      customerServices[service]=(customerServices[service]??0)+1;
    }
  }

  const ranking = (values: Counter, limit = 8) =>
    Object.entries(values)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([name, count]) => ({ name, count }));

  return {
    count: current.length,
    totalLoaded: rows.length,
    incomplete,
    statuses,
    kindCounts,
    customerStatuses,
    customerSources:ranking(customerSources),
    customerServices:ranking(customerServices),
    daily: Object.entries(daily)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, count]) => ({ date, count })),
    sources: ranking(sources),
    services: ranking(services),
    recent: current.slice(0, 6).map((lead) => ({
      id: lead.id,
      name: lead.data.name || "—",
      service: lead.data.requestedService || lead.data.need || "—",
      created_at: lead.created_at,
      status: lead.status,
      lead_type: lead.lead_type,
    })),
  };
}

async function leadOverview(days: number) {
  const store = await getStore();
  const rows: StoredLead[] = [];
  const pageSize = 500;

  // Disclose an incomplete count instead of silently displaying an inaccurate total.
  for (let offset = 0; offset < 5000; offset += pageSize) {
    const part = await store.list({ offset, limit: pageSize });
    rows.push(...part);
    if (part.length < pageSize) return aggregate(rows, days, false);
  }
  return aggregate(rows, days, true);
}

export async function GET(request: Request) {
  if (!authenticated(request)) return json({ ok: false }, 401);
  const raw = new URL(request.url).searchParams.get("days") || "30";
  if (!["7", "30", "90"].includes(raw)) {
    return json({ ok: false, error: "Invalid period" }, 400);
  }
  const days = Number(raw);
  const [leads, analytics] = await Promise.allSettled([
    leadOverview(days), getGa4Report(days),
  ]);

  return json({
    ok: true,
    days,
    generatedAt: new Date().toISOString(),
    leads: leads.status === "fulfilled"
      ? { status: "ready", data: leads.value }
      : { status: "unavailable", data: null },
    ga4: analytics.status === "fulfilled"
      ? analytics.value
      : { status: "unavailable", data: null },
  });
}
