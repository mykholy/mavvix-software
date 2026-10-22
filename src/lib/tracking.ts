/** Only these safe, non-identifying event dimensions can reach analytics. */
type TrackingPayload = Record<string, string | number | boolean | undefined>;
const allowedDimensions = new Set(["locale","requestedService","source","channel","intent","filter","status","kind"]);
const safeEventName = /^[a-z][a-z0-9_]{1,39}$/;
type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}
export function trackEvent(event: string, payload: TrackingPayload = {}) {
  if (typeof window === "undefined" || !safeEventName.test(event)) return;
  const safe = Object.fromEntries(
    Object.entries(payload).filter(([key,val]) => allowedDimensions.has(key) &&
      (typeof val==="string"
        ? val.length<=100 && !val.includes("@") && !/https?:\/\//i.test(val)
        : typeof val==="boolean" || typeof val==="number")
    )
  );
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...safe });
  try {
    if (localStorage.getItem("mavvix-analytics-consent-v1") === "accepted") window.gtag?.("event", event, safe);
  } catch { /* Consent not available, no analytics event. */ }
}
