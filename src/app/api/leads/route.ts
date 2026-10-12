import { NextResponse } from "next/server";
import { contactLeadSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = contactLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.flatten() }, { status: 400 });
  }

  const webhookUrl = process.env.LEADS_WEBHOOK_URL?.trim();
  // Never claim success if the lead has nowhere to go.
  if (!webhookUrl) {
    return NextResponse.json({ ok: false, error: "Lead collection is not configured" }, { status: 503 });
  }
  try {
    const endpoint = new URL(webhookUrl);
    if (endpoint.protocol !== "https:" && (process.env.NODE_ENV === "production" || endpoint.hostname !== "localhost")) {
      return NextResponse.json({ ok: false, error: "Insecure lead destination" }, { status: 503 });
    }
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "mavvix-website",
        submittedAt: new Date().toISOString(),
        lead: parsed.data,
      }),
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) {
      return NextResponse.json({ ok: false, error: "Lead delivery failed" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Lead delivery unavailable" }, { status: 502 });
  }
}
