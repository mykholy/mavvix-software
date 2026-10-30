"use client";
import type { Locale } from "@/lib/types";
export function AnalyticsPreferences({locale}:{locale:Locale}) {
  function update() {
    try {localStorage.removeItem("mavvix-analytics-consent-v1");} catch {}
    window.gtag?.("consent","update",{
      analytics_storage:"denied",
      ad_storage:"denied",
      ad_user_data:"denied",
      ad_personalization:"denied"
    });
    window.dispatchEvent(new Event("mavvix-consent-change"));
    // A full reload unloads consent-gated session-replay scripts after withdrawal.
    window.location.reload();
  }
  return <button type="button" className="footer-link text-start" onClick={update}>
    {locale==="ar"?"إعدادات الخصوصية والتحليلات":"Privacy & analytics preferences"}
  </button>;
}
