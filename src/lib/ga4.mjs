// Read-only GA4 Data API integration. Credentials never leave the server.
import { createSign } from "node:crypto";

const base = "https://analyticsdata.googleapis.com/v1beta/properties/";
const cache = new Map();
let tokenCache = null;
const metric = (name) => ({ name });
const dimension = (name) => ({ name });
const safeNumber = (value) => Number.isFinite(Number(value)) ? Number(value) : 0;
const values = (row, type) => (row?.[type] || []).map((v) => v.value ?? "");

export function ga4Configured() {
  return Boolean(/^\d+$/.test(process.env.GA4_PROPERTY_ID || "") &&
    /^[^\s@]+@[^\s@]+$/.test(process.env.GA4_CLIENT_EMAIL || "") &&
    (process.env.GA4_PRIVATE_KEY?.includes("PRIVATE KEY") || Boolean(process.env.GA4_PRIVATE_KEY_BASE64)));
}

async function accessToken() {
  if (tokenCache && tokenCache.expires > Date.now()) return tokenCache.value;
  const now = Math.floor(Date.now() / 1000);
  const encode = (input) => Buffer.from(JSON.stringify(input)).toString("base64url");
  const header = encode({ alg: "RS256", typ: "JWT" });
  const payload = encode({
    iss: process.env.GA4_CLIENT_EMAIL,
    scope: "https://www.googleapis.com/auth/analytics.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  });
  const assertion = header + "." + payload;
  const key = process.env.GA4_PRIVATE_KEY_BASE64
    ? Buffer.from(process.env.GA4_PRIVATE_KEY_BASE64, "base64").toString("utf8")
    : (process.env.GA4_PRIVATE_KEY || "").replace(/\\n/g, "\n");
  const signature = createSign("RSA-SHA256").update(assertion).end().sign(key, "base64url");
  const body = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion: assertion + "." + signature,
  });
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body, cache: "no-store", signal: AbortSignal.timeout(9000),
  });
  if (!response.ok) throw new Error("Google OAuth authentication failed");
  const data = await response.json();
  if (typeof data.access_token !== "string") throw new Error("Missing Google access token");
  tokenCache = { value: data.access_token, expires: Date.now() + Math.min((Number(data.expires_in) || 3600) - 90, 3000) * 1000 };
  return tokenCache.value;
}

async function report(path, body, token) {
  const response = await fetch(base + process.env.GA4_PROPERTY_ID + ":" + path, {
    method: "POST", headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(body), cache: "no-store", signal: AbortSignal.timeout(14000),
  });
  if (!response.ok) throw new Error("GA4 Data API request failed (" + response.status + ")");
  return response.json();
}
const rowNumbers = (report) => (report?.rows || []).map((r) => ({
  dims: values(r, "dimensionValues"), nums: values(r, "metricValues").map(safeNumber)
}));

export async function getGa4Report(days = 30) {
  if (![7, 30, 90].includes(days)) days = 30;
  if (!ga4Configured()) return { status: "not_configured", data: null };
  const key = process.env.GA4_PROPERTY_ID + ":" + days;
  const cached = cache.get(key);
  if (cached && cached.expires > Date.now()) return cached.result;
  try {
    const token = await accessToken();
    const dateRanges = [{ startDate: (days - 1) + "daysAgo", endDate: "today" }];
    const make = (dims, metrics, limit = "100") => ({
      dateRanges, dimensions: dims.map(dimension), metrics: metrics.map(metric), limit
    });
    const first = [
      make([], ["activeUsers", "newUsers", "sessions", "screenPageViews", "engagementRate", "averageSessionDuration"]),
      make(["date"], ["activeUsers", "sessions", "screenPageViews"], "100"),
      make(["pagePath"], ["screenPageViews", "activeUsers", "userEngagementDuration"], "25"),
      make(["sessionDefaultChannelGroup"], ["sessions"], "15"),
      make(["deviceCategory"], ["activeUsers"], "10"),
    ];
    const second = [
      make(["country"], ["activeUsers"], "12"),
      make(["eventName"], ["eventCount"], "35"),
    ];
    const [batchA, batchB] = await Promise.all([
      report("batchRunReports", { requests: first }, token),
      report("batchRunReports", { requests: second }, token),
    ]);
    const a = batchA.reports || [], b = batchB.reports || [];
    if (a.length !== 5 || b.length !== 2) throw new Error("Incomplete GA4 reports");
    const summary = rowNumbers(a[0])[0]?.nums || [];
    const data = {
      periodDays: days,
      summary: {
        activeUsers: summary[0] || 0, newUsers: summary[1] || 0, sessions: summary[2] || 0,
        views: summary[3] || 0, engagementRate: summary[4] || 0,
        avgSessionSeconds: summary[5] || 0,
      },
      daily: rowNumbers(a[1]).map((r) => ({
        date: r.dims[0], users: r.nums[0], sessions: r.nums[1], views: r.nums[2],
      })).sort((x, y) => x.date.localeCompare(y.date)),
      pages: rowNumbers(a[2]).map((r) => ({
        path: r.dims[0], views: r.nums[0], users: r.nums[1],
        // Engagement seconds / page view: directional estimate, not individual dwell time.
        engagementSecondsPerView: r.nums[0] ? r.nums[2] / r.nums[0] : 0,
      })).sort((x, y) => y.views - x.views),
      channels: rowNumbers(a[3]).map((r) => ({ name: r.dims[0], count: r.nums[0] })).sort((x, y) => y.count - x.count),
      devices: rowNumbers(a[4]).map((r) => ({ name: r.dims[0], count: r.nums[0] })).sort((x, y) => y.count - x.count),
      countries: rowNumbers(b[0]).map((r) => ({ name: r.dims[0], count: r.nums[0] })).sort((x, y) => y.count - x.count),
      events: rowNumbers(b[1]).map((r) => ({ name: r.dims[0], count: r.nums[0] })).sort((x, y) => y.count - x.count),
      sampled: Boolean(a.some((r) => r?.metadata?.samplingMetadatas?.length) || b.some((r) => r?.metadata?.samplingMetadatas?.length)),
      fetchedAt: new Date().toISOString(),
    };
    // Realtime active users (past 30 minutes). Failure does not hide historical reports.
    try {
      const live = await report("runRealtimeReport", {
        metrics: [{ name: "activeUsers" }]
      }, token);
      data.realtimeUsers = safeNumber(live?.rows?.[0]?.metricValues?.[0]?.value);
    } catch { data.realtimeUsers = null; }
    const result = { status: "ready", data };
    cache.set(key, { expires: Date.now() + 5 * 60_000, result });
    return result;
  } catch {
    return { status: "unavailable", data: null };
  }
}
