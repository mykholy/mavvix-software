import { authenticated } from "@/lib/leads/auth.mjs";
import { getStore, statuses } from "@/lib/leads/store.mjs";
import { csvCell, json, privateHeaders, readJson, sameOrigin } from "@/lib/leads/http.mjs";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export async function GET(request: Request) {
  if (!authenticated(request)) return json({ ok: false }, 401);
  try {
    const url = new URL(request.url);
    const status = url.searchParams.get("status") || "";
    const kind = url.searchParams.get("kind") || "";
    if (kind && !["customer","agency","referral"].includes(kind)) return json({ok:false},400);
    const offset = Number(url.searchParams.get("offset") || 0);
    if ((status && !statuses.includes(status)) || !Number.isSafeInteger(offset) || offset < 0 || offset > 1_000_000) return json({ ok: false }, 400);
    const rows = await (await getStore()).list({ status, kind, offset, limit: 51 });
    const data = rows.slice(0, 50);
    if (url.searchParams.get("format") === "csv") {
      const headers = ["id", "created_at", "status", "type", "name", "phone", "email", "service", "description", "campaign", "source"];
      const lines = data.map(row => [row.id, row.created_at, row.status, row.lead_type, row.data.name, row.data.phone, row.data.email, row.data.requestedService || row.data.need, row.data.description || row.data.brief, row.data.attribution?.utmCampaign, row.data.attribution?.utmSource].map(csvCell).join(","));
      return new Response("\uFEFF" + headers.map(csvCell).join(",") + "\r\n" + lines.join("\r\n"), { headers: { ...privateHeaders, "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="mavvix-leads-page.csv"' } });
    }
    return json({ data, hasMore: rows.length > 50 });
  } catch { return json({ ok: false, error: "Could not load leads" }, 503); }
}
export async function PATCH(request: Request) {
  if (!authenticated(request)) return json({ ok: false }, 401);
  if (!sameOrigin(request, true)) return json({ ok: false }, 403);
  try {
    const body = await readJson(request, 1024);
    if (!/^MV-[0-9a-f-]{36}$/.test(body?.id) || !statuses.includes(body?.status)) return json({ ok: false }, 400);
    const updated = await (await getStore()).update(body.id, body.status);
    return json({ ok: updated }, updated ? 200 : 404);
  } catch { return json({ ok: false, error: "Could not update lead" }, 503); }
}
