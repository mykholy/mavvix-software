/**
 * Audit the complete rendered site from its own sitemap after Next.js builds.
 * Run after scripts/smoke.mjs:
 *    node scripts/site-integrity.mjs
 *
 * This test uses localhost. It does not assert production WAF or inbox delivery.
 */
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const base = "http://127.0.0.1:3109";
const canonicalOrigin = "https://mavvix.com";
const errors = [];
const warnings = [];
const assetPaths = new Set();
const titlesByLocale = new Map();
let checked = 0;
const child = spawn("npm", ["run","start","--","-p","3109"], {
  env: { ...process.env, NEXT_PUBLIC_SITE_URL: canonicalOrigin },
  stdio: "pipe",
  detached: true,
});
let output = "";
child.stdout.on("data",chunk=>{output += chunk.toString()});
child.stderr.on("data",chunk=>{output += chunk.toString()});

async function get(path, extra = {}) {
  return fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(20000), ...extra });
}

async function ready() {
  for(let i=0;i<45;i++){
    if(child.exitCode !== null)throw Error("Server closed unexpectedly: " + output.slice(-1200));
    try { const r=await get("/robots.txt"); if(r.ok)return; } catch{}
    await sleep(450);
  }
  throw Error("Local production server not ready: " + output.slice(-1200));
}
function tagValue(html,tagName,attrName,attrValue,outputAttr){
  const start = new RegExp("<"+tagName+"\\b[^>]*>", "gi");
  for(const tag of html.match(start) ?? []){
    if(new RegExp("\\b"+attrName+"=[\\\"']"+attrValue+"[\\\"']","i").test(tag)){
      const m = tag.match(new RegExp("\\b"+outputAttr+"=[\\\"']([^\\\"']+)[\\\"']","i"));
      return m?.[1] ?? "";
    }
  }
  return "";
}
function parseLinks(html){
  const result=[];
  const links=html.match(/<a\s[^>]*href="[^"]+"[^>]*>/gi) ?? [];
  for(const tag of links){
    const href=tag.match(/\bhref="([^"]+)"/i)?.[1]?.replaceAll("&amp;","&");
    if(href)result.push(href);
  }
  return result;
}
function checkPage({path,html,status}) {
  if(status!==200){errors.push(path+": HTTP "+status);return}
  checked++;
  const expected=canonicalOrigin+path;
  const canonical=tagValue(html,"link","rel","canonical","href");
  if(canonical!==expected)errors.push(path+": canonical="+JSON.stringify(canonical));
  const ar=tagValue(html,"link","hreflang","ar","href");
  const en=tagValue(html,"link","hreflang","en","href");
  if(!ar || !en)errors.push(path+": bilingual alternates missing");
  const localizedSuffix = path.replace(/^\/(ar|en)/, "");
  if(ar!==canonicalOrigin+"/ar"+localizedSuffix || en!==canonicalOrigin+"/en"+localizedSuffix)
    errors.push(path+": incorrect localized alternate URLs");
  if(!/<h1\b/i.test(html))errors.push(path+": no H1");
  if(!/<title[>\s]/i.test(html))errors.push(path+": no page title");
  const pageTitle = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "";
  if(!pageTitle)errors.push(path+": empty title");
  else {
    const key=(path.startsWith("/ar")?"ar:":"en:")+pageTitle;
    const first=titlesByLocale.get(key);
    if(first && first!==path)warnings.push(path+": duplicate page title shared with "+first);
    else titlesByLocale.set(key,path);
  }
  const description=tagValue(html,"meta","name","description","content");
  if(!description.trim())errors.push(path+": missing meta description");
  const lang=path.startsWith("/ar")?"ar":"en";
  if(!new RegExp('<html[^>]*\\blang="'+lang+'"','i').test(html))errors.push(path+": wrong html lang");
  if(!new RegExp('<html[^>]*\\bdir="'+(lang==="ar"?"rtl":"ltr")+'"','i').test(html))errors.push(path+": wrong text direction");
  if(/\/insights\/[^/]+$/.test(path)&&!/BlogPosting/.test(html))errors.push(path+": BlogPosting schema missing");
  if(/\/solutions\/[^/]+$/.test(path)&&!/"Service"/.test(html))errors.push(path+": Service schema missing");
  const images=html.match(/<img\s[^>]*>/gi) ?? [];
  for(const img of images){
    if(!/\balt="/i.test(img))warnings.push(path+": img without alt");
    let src=img.match(/\bsrc="([^"]+)"/i)?.[1]?.replaceAll("&amp;","&");
    if(!src)continue;
    try{
      const url=new URL(src,canonicalOrigin);
      if(url.pathname==="/_next/image")src=url.searchParams.get("url") || "";
      else src=url.pathname;
      if(/^\/(images\/mavvix\/|brand\/|visuals\/)/.test(src))assetPaths.add(src);
    }catch{}
  }
  if(path==="/ar"||path==="/en"){
    for(const legal of ["privacy-policy","terms","refund-policy","about","process","faq"])
      if(!html.includes('href="'+path+"/"+legal+'"'))errors.push(path+": missing discoverable footer link "+legal);
    if(!html.includes('href="#main-content"'))errors.push(path+": keyboard skip link missing");
  }
}

try {
  await ready();
  const feed=await get("/feed.xml");
  if(feed.status!==200)errors.push("RSS feed: HTTP "+feed.status);
  else {
    const rss=await feed.text();
    if(!String(feed.headers.get("content-type")).includes("application/rss+xml"))
      errors.push("RSS feed: wrong content-type");
    for(const slug of [
      "ecommerce-order-confirmation-reduce-returns",
      "clinic-appointment-no-show-whatsapp-reminders",
      "repair-center-ticket-tracking-whatsapp-customer-updates",
      "pos-inventory-small-retail-business-guide",
      "company-website-no-leads-landing-page-fix"
    ]) if(!rss.includes(slug))errors.push("RSS feed missing article "+slug);
  }
  for(const path of [
    "/images/mavvix/00-homepage/home-hero-egypt-business-team.webp",
    "/images/mavvix/01-whatsapp-automation/whatsapp-automation-hero-inquiry-workflow.webp",
    "/images/mavvix/02-lead-management/lead-management-detailed-pipeline-dashboard.webp",
    "/images/mavvix/10-clinics-appointments/clinics-appointments-front-desk-dashboard.webp"
  ]){
    const result=await get(path);
    if(result.status!==200)errors.push("WebP missing "+path+": HTTP "+result.status);
    else if(!String(result.headers.get("content-type")).startsWith("image/webp"))
      errors.push("WebP invalid content-type "+path);
  }
  const sitemap=await get("/sitemap.xml");
  if(sitemap.status!==200)throw Error("No sitemap HTTP 200: "+sitemap.status);
  const xml=await sitemap.text();
  const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
  if(urls.length<60)throw Error("Sitemap unexpectedly small: "+urls.length);
  if(new Set(urls).size!==urls.length)throw Error("Sitemap has duplicate URLs");
  if(urls.some(x=>!x.startsWith(canonicalOrigin+"/")))throw Error("Sitemap contains noncanonical host");

  const allPaths=new Set(urls.map(x=>new URL(x).pathname));
  const linkedPaths=new Set();
  for(let i=0;i<urls.length;i+=8){
    const batch=urls.slice(i,i+8);
    await Promise.all(batch.map(async url=>{
      const path=new URL(url).pathname;
      try {
        const res=await get(path);
        const html=await res.text();
        checkPage({path,html,status:res.status});
        for(const href of parseLinks(html)){
          if(href.startsWith("#")||href.startsWith("mailto:")||href.startsWith("tel:"))continue;
          try{
            const u=new URL(href,canonicalOrigin);
            if(u.hostname!=="mavvix.com")continue;
            if(u.pathname.startsWith("/_next/"))continue;
            if(!allPaths.has(u.pathname))linkedPaths.add(u.pathname);
          }catch{}
        }
      } catch(e){errors.push(path+": "+String(e))}
    }));
  }
  console.log("Sitemap: "+urls.length+" URLs, checked "+checked+" rendered pages.");
  // URLs linked from a page but not in the XML sitemap are not necessarily bad
  // (e.g. home redirect); only flag a broken destination.
  for(const path of linkedPaths){
    try{
      const res=await get(path);
      if(![200,301,302,307,308].includes(res.status))errors.push("Internal link "+path+": HTTP "+res.status);
      else console.log("Additional internal route OK: "+path+" ("+res.status+")");
    }catch(e){errors.push("Internal link "+path+": "+String(e))}
  }
  for(const path of ["/brand-mark.svg","/visuals/hero-workflow.svg","/visuals/editorial-library.svg","/visuals/operations-map.svg","/visuals/ai-team-concept.webp","/opengraph-image"]){
    const r=await get(path);
    if(r.status!==200)errors.push("Asset "+path+": HTTP "+r.status);
    if(!String(r.headers.get("content-type")).startsWith("image/"))errors.push("Asset "+path+": wrong content type");
  }
  for(const asset of assetPaths){
    try{
      const res=await get(asset);
      if(res.status!==200)errors.push("Referenced image "+asset+": HTTP "+res.status);
      else if(!String(res.headers.get("content-type")).startsWith("image/"))errors.push("Referenced image "+asset+": invalid content type");
    }catch(e){errors.push("Referenced image "+asset+": "+String(e))}
  }
  console.log("Referenced local images checked: "+assetPaths.size);
  console.log("Link targets outside sitemap: "+linkedPaths.size);
  console.log("Warnings: "+warnings.length);
  for(const w of warnings.slice(0,15))console.warn("WARN "+w);
  for(const e of errors)console.error("FAIL "+e);
  if(errors.length)throw Error("Failed "+errors.length+" site integrity checks");
  console.log("PASS: all sitemap pages, bilingual SEO tags, internal targets and assets validated");
}finally{
  if(child.pid){try{process.kill(-child.pid,"SIGTERM")}catch{child.kill("SIGTERM")}}
  child.stdout.destroy();
  child.stderr.destroy();
}
