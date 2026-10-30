"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const measurementId = "G-XFZZ8J7Q4F";
const preferenceKey = "mavvix-analytics-consent-v1";
// Clarity remains disabled unless the site owner configures a real project ID.
// Both tools are optional and require explicit visitor analytics consent.
const clarityProjectId = (process.env.NEXT_PUBLIC_MICROSOFT_CLARITY_ID ?? "").trim();
const clarityConfigured = /^[a-z0-9]{6,32}$/i.test(clarityProjectId);

type ConsentChoice = "accepted" | "rejected";
type Gtag = (...args: unknown[]) => void;
const getGtag = (): Gtag | undefined =>
  typeof window === "undefined" ? undefined : (window as Window & {gtag?: Gtag}).gtag;

function readPreference(): ConsentChoice | null {
  try {
    const saved = localStorage.getItem(preferenceKey);
    return saved === "accepted" || saved === "rejected" ? saved : null;
  } catch { return null; }
}
// Include only short, well-formed campaign tags. Never forward arbitrary query
// strings (contact details, free-text search or ?service= params) to analytics.
function safeCampaignPageLocation(pathname: string): string {
  const page = new URL(pathname, window.location.origin);
  const incoming = new URLSearchParams(window.location.search);
  for (const name of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_id", "gclid", "gbraid", "wbraid", "msclkid"]) {
    const value = incoming.get(name);
    if (value && value.length <= 80 && /^[a-z0-9_. +\\-]+$/i.test(value)) {
      page.searchParams.set(name, value);
    }
  }
  return page.toString();
}
function subscribePreference(onChange: () => void) {
  window.addEventListener("storage",onChange);
  window.addEventListener("mavvix-consent-change",onChange);
  return () => {
    window.removeEventListener("storage",onChange);
    window.removeEventListener("mavvix-consent-change",onChange);
  };
}
export function SiteAnalytics({locale}:{locale:"ar"|"en"}) {
  const pathname = usePathname();
  const [ready,setReady] = useState(false);
  const choice = useSyncExternalStore<ConsentChoice | null>(subscribePreference,readPreference,()=> "rejected");
  const lastPage = useRef("");

  useEffect(()=>{
    if(!ready || choice!=="accepted" || !pathname) return;
    const pageLocation = safeCampaignPageLocation(pathname);
    if(lastPage.current===pageLocation) return;
    lastPage.current=pageLocation;
    getGtag()?.("event","page_view",{
      page_location:pageLocation,
      page_path:pathname,
      page_title:document.title,
      language:locale
    });
  },[pathname,ready,choice,locale]);

  function choose(next:ConsentChoice) {
    try {localStorage.setItem(preferenceKey,next);} catch {}
    window.dispatchEvent(new Event("mavvix-consent-change"));
    getGtag()?.("consent","update",{
      analytics_storage:next==="accepted"?"granted":"denied",
      ad_storage:"denied",
      ad_user_data:"denied",
      ad_personalization:"denied"
    });
  }

  const init = [
    "window.dataLayer=window.dataLayer||[];",
    "window.gtag=function(){window.dataLayer.push(arguments);};",
    "window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});",
    "try{if(localStorage.getItem('mavvix-analytics-consent-v1')==='accepted'){window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});}}catch(e){}",
    "window.gtag('js',new Date());",
    "window.gtag('config','G-XFZZ8J7Q4F',{send_page_view:false});"
  ].join("\n");

  const clarityInit = [
    "window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments);};",
    "window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});",
    "(function(d,id){var s=d.createElement('script');s.async=true;s.src='https://www.clarity.ms/tag/'+id;d.head.appendChild(s);})(document," + JSON.stringify(clarityProjectId) + ");",
  ].join("\n");

  return <>
    <Script id="mavvix-ga4-init" strategy="afterInteractive" onReady={()=>setReady(true)}>{init}</Script>
    <Script src={"https://www.googletagmanager.com/gtag/js?id="+measurementId} strategy="afterInteractive"/>
    {clarityConfigured && choice === "accepted" ? <Script id="mavvix-clarity-init" strategy="afterInteractive">{clarityInit}</Script> : null}
    {!choice ? <aside
      role="region"
      aria-label={locale==="ar"?"خيارات قياس الزيارات":"Analytics preferences"}
      className="fixed bottom-3 start-3 z-[90] w-[min(420px,calc(100vw-24px))] rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-4 text-[var(--foreground)] shadow-2xl sm:bottom-5 sm:start-5 sm:p-5"
    >
      <p className="text-sm font-black">{locale==="ar"?"ساعدنا نحسّن الموقع":"Help us improve the site"}</p>
      <p className="mt-2 text-xs leading-6 text-[var(--ui-muted)]">
        {locale==="ar"
        ?`بإذنك، بنستخدم Google Analytics${clarityConfigured ? " وMicrosoft Clarity لخرائط التفاعل وتسجيل الجلسات بعد إخفاء حقول التواصل" : ""} لتحسين تجربتك. تقدر ترفض وتكمل عادي. بيانات نماذج التواصل لا تُرسل إلى Google Analytics.`
        :`With your permission, Google Analytics${clarityConfigured ? " and Microsoft Clarity (masked interaction heatmaps and session recordings)" : ""} help us improve the site. You may decline and continue. Contact details are not sent to Google Analytics.`}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={()=>choose("accepted")} className="brand-button text-xs">{locale==="ar"?"أوافق":"Allow analytics"}</button>
        <button type="button" onClick={()=>choose("rejected")} className="brand-button-outline text-xs">{locale==="ar"?"بدون قياس":"Continue without analytics"}</button>
      </div>
    </aside> : null}
  </>;
}
