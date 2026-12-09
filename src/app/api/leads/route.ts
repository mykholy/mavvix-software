import { contactLeadSchema, partnerLeadSchema, prepareGrowthContact } from "@/lib/validation";
import { actorHash, adminConfigured, getStore, newRecord, storageConfigured, StoreError } from "@/lib/leads/store.mjs";
import { json, payloadHash, readJson, sameOrigin } from "@/lib/leads/http.mjs";
import { ensureVisitorCookie } from "@/lib/leads/visitor.mjs";
import { notifyNewLead } from "@/lib/leads/notifications.mjs";
import { controlApiConfigured, controlApiHealth, submitControlLead } from "@/lib/leads/control-api.mjs";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";
function configured() { return controlApiConfigured() || (process.env.LEADS_INTAKE_ENABLED === "true" && storageConfigured() && adminConfigured()); }
export async function GET(request: Request) {
  if (!configured()) return json({ enabled: false });
  if (controlApiConfigured()) {
    const healthy = await controlApiHealth();
    const visitorCookie = healthy ? ensureVisitorCookie(request.headers) : null;
    return json({ enabled: healthy }, 200, visitorCookie ? { "Set-Cookie": visitorCookie } : {});
  }
  try {
    const healthy = await (await getStore()).health();
    const visitorCookie = healthy ? ensureVisitorCookie(request.headers) : null;
    return json({ enabled: healthy }, 200, visitorCookie ? { "Set-Cookie": visitorCookie } : {});
  } catch { return json({ enabled: false }); }
}
export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ ok: false, error: "Invalid origin" }, 403);
  if (!configured()) return json({ ok: false, error: "Lead collection is unavailable" }, 503);
  try {
    const body = await readJson(request);
    if (!body || typeof body !== "object" || Array.isArray(body) || (typeof body.fax === "string" && body.fax.length)) return json({ ok: false, error: "Invalid lead details" }, 400);
    const contact = contactLeadSchema.safeParse(body);
    let refererPath = "";
    try {
      const referer = new URL(request.headers.get("referer") || "");
      if (referer.origin === new URL(process.env.NEXT_PUBLIC_SITE_URL || request.url).origin) refererPath = referer.pathname;
    } catch { /* Referrer is optional and never trusted as authorization. */ }
    const prepared = contact.success ? prepareGrowthContact(contact.data, body.growthContext, refererPath) : null;
    const partner = contact.success || body.growthContext !== undefined ? null : partnerLeadSchema.safeParse(body);
    const payload = prepared ? { type: "contact", data: prepared } : partner?.success ? { type: "partner", data: partner.data } : null;
    if (!payload) return json({ ok: false, error: "Invalid lead details" }, 400);
    const requestId = request.headers.get("idempotency-key") || "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestId)) return json({ ok: false, error: "A valid request key is required" }, 400);
    const record = newRecord(payload.type, payload.data, requestId.toLowerCase(), payloadHash(payload.type, payload.data));
    const actor = actorHash(request.headers);
    if (controlApiConfigured()) {
      const remote = await submitControlLead(record, actor);
      if (!remote.ok) {
        return json({ ok: false, error: remote.status === 429 ? "Too many requests" : "Request key conflict" }, remote.status,
          remote.status === 429 ? { "Retry-After": "900" } : {});
      }
      if (!remote.duplicate) await notifyNewLead({ ...record, id: remote.id });
      return json({ ok: true, requestId: remote.id }, remote.duplicate ? 200 : 201);
    }
    const saved = await (await getStore()).put(record, actor);
    if (!saved.duplicate) {
      // The provider must never change the accepted lead receipt or create duplicate leads.
      await notifyNewLead(record);
    }
    return json({ ok: true, requestId: saved.id }, saved.duplicate ? 200 : 201);
  } catch (error) {
    if (error instanceof StoreError && error.code === "conflict") return json({ ok: false, error: "Request key already used for different details" }, 409);
    if (error instanceof StoreError && error.code === "rate_limit") return json({ ok: false, error: "Too many requests. Try later." }, 429, { "Retry-After": "900" });
    if (error && typeof error === "object" && "status" in error && [400, 413, 415].includes(Number(error.status))) return json({ ok: false, error: "Invalid request" }, Number(error.status));
    return json({ ok: false, error: "Could not confirm that your request was saved. Please retry or contact us directly." }, 503);
  }
}
