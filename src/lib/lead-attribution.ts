const storageKey = "mavvix-inquiry-source-v1";
export type LeadAttribution = { landingPage: string; referrer?: string; utmSource?: string; utmMedium?: string; utmCampaign?: string; utmContent?: string; utmTerm?: string };
export function rememberLeadAttribution(): LeadAttribution {
  const query = new URLSearchParams(window.location.search);
  let referrer = "";
  try { if (document.referrer) referrer = new URL(document.referrer).origin; } catch {}
  const current: LeadAttribution = {
    landingPage: window.location.pathname.slice(0, 200), referrer,
    utmSource: query.get("utm_source")?.slice(0, 120), utmMedium: query.get("utm_medium")?.slice(0, 120),
    utmCampaign: query.get("utm_campaign")?.slice(0, 120), utmContent: query.get("utm_content")?.slice(0, 120), utmTerm: query.get("utm_term")?.slice(0, 120),
  };
  try {
    const raw = sessionStorage.getItem(storageKey);
    if (raw && raw.length <= 2000 && !current.utmSource && !current.utmCampaign) {
      const old = JSON.parse(raw);
      if (typeof old.landingPage === "string" && old.landingPage.startsWith("/")) return {
        landingPage: old.landingPage.slice(0, 200),
        ...Object.fromEntries(["referrer", "utmSource", "utmMedium", "utmCampaign", "utmContent", "utmTerm"].filter(k => typeof old[k] === "string").map(k => [k, old[k].slice(0, k === "referrer" ? 500 : 120)])),
      };
    }
    sessionStorage.setItem(storageKey, JSON.stringify(current));
  } catch { /* Storage is optional; submission still works. */ }
  return current;
}
