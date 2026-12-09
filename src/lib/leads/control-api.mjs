// Server-only integration with dash.mavvix.com.
// The public browser never receives the ingest token or the dashboard origin config.
const productionHost = "dash.mavvix.com";

export function controlApiOrigin() {
  const url = String(process.env.MAVVIX_CONTROL_URL || "").trim();
  const token = String(process.env.MAVVIX_CONTROL_TOKEN || "").trim();
  if (token.length < 32 || token.length > 256 || !url) return null;
  try {
    const parsed = new URL(url);
    if (
      parsed.protocol !== "https:" ||
      parsed.hostname !== productionHost ||
      parsed.port || parsed.pathname !== "/" ||
      parsed.search || parsed.hash || parsed.username || parsed.password
    ) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function controlApiConfigured() {
  return process.env.LEADS_STORAGE === "remote_api" &&
    process.env.LEADS_INTAKE_ENABLED === "true" &&
    (process.env.LEADS_SESSION_SECRET || "").length >= 32 &&
    Boolean(controlApiOrigin());
}

export async function controlApiHealth() {
  const origin = controlApiOrigin();
  if (!origin || !controlApiConfigured()) return false;
  try {
    const result = await fetch(new URL("/api/v1/health", origin), {
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(3500),
    });
    if (!result.ok) return false;
    const data = await result.json();
    return data?.ok === true;
  } catch {
    return false;
  }
}

export async function submitControlLead(record, actor) {
  const origin = controlApiOrigin();
  if (!origin || !controlApiConfigured()) throw new Error("Control intake unavailable");
  const response = await fetch(new URL("/api/v1/leads", origin), {
    method: "POST", redirect: "error", cache: "no-store",
    signal: AbortSignal.timeout(9000),
    headers: {
      "Authorization": "Bearer " + process.env.MAVVIX_CONTROL_TOKEN.trim(),
      "Content-Type": "application/json",
      "Idempotency-Key": record.request_key,
      "X-Mavvix-Actor": actor,
    },
    body: JSON.stringify({type: record.lead_type, data: record.data}),
  });
  if (response.status === 409 || response.status === 429) {
    return {ok: false, status: response.status};
  }
  if (!response.ok) throw new Error("Control backend rejected intake");
  const data = await response.json();
  if (data?.ok !== true || !/^MV-[0-9a-f-]{36}$/i.test(data.requestId || "")) {
    throw new Error("Control backend returned an invalid receipt");
  }
  return {ok: true, status: response.status, id: data.requestId, duplicate: data.duplicate === true};
}
