import { NextResponse } from "next/server";
import { contactLeadSchema, partnerLeadSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

// Configuration is checked at request time so updating a delivery destination
// does not require rebuilding client-side assets.
function getDestination(): URL | null {
  const configured = process.env.LEADS_WEBHOOK_URL?.trim();
  if (!configured) return null;
  try {
    const destination = new URL(configured);
    if (destination.protocol !== "https:" && !(process.env.NODE_ENV !== "production" && destination.hostname === "localhost")) return null;
    return destination;
  } catch {
    return null;
  }
}

export async function GET() {
  return NextResponse.json({ enabled: Boolean(getDestination()) }, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  // A bound on request size limits accidental oversized payloads and basic abuse.
  if (Number(request.headers.get("content-length") || 0) > 16_384) {
    return NextResponse.json({ ok: false, error: "Request too large" }, { status: 413 });
  }
  const destination = getDestination();
  if (!destination) {
    return NextResponse.json({ ok: false, error: "Lead collection is not configured" }, { status: 503 });
  }
  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 16_384) return NextResponse.json({ ok: false, error: "Request too large" }, { status: 413 });
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const contact = contactLeadSchema.safeParse(body);
  const partner = contact.success ? null : partnerLeadSchema.safeParse(body);
  if (!contact.success && !partner?.success) {
    return NextResponse.json({ ok: false, error: "Invalid lead details" }, { status: 400 });
  }
  // Explicit discriminant makes the two payload contracts type-safe.
  const payload = contact.success
    ? { leadType: "contact", lead: contact.data }
    : partner?.success
      ? { leadType: "partner", lead: partner.data }
      : null;
  if (!payload) return NextResponse.json({ ok: false, error: "Invalid lead details" }, { status: 400 });
  // Reuse a client's UUID for safe retry deduplication at the receiver.
  const requestedId = request.headers.get("idempotency-key") ?? "";
  const requestId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestedId)
    ? requestedId.toLowerCase()
    : crypto.randomUUID();
  const token = process.env.LEADS_WEBHOOK_TOKEN?.trim();
  try {
    const response = await fetch(destination, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Mavvix-Request-Id": requestId,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ source: "mavvix-website", leadType: payload.leadType, requestId, submittedAt: new Date().toISOString(), lead: payload.lead }),
      signal: AbortSignal.timeout(9000),
      cache: "no-store",
    });
    // Downstream must return 2xx only AFTER durable storage/acceptance.
    if (!response.ok) return NextResponse.json({ ok: false, error: "Lead delivery failed" }, { status: 502 });
    return NextResponse.json({ ok: true, requestId }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ ok: false, error: "Lead delivery unavailable" }, { status: 502 });
  }
}
