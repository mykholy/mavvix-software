import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const port = "3107";
const base = "http://127.0.0.1:" + port;
const child = spawn("npm",["run","start","--","-p",port],{env:{...process.env,NEXT_PUBLIC_SITE_URL:"https://mavvix.com"},stdio:"pipe",detached:true});
let logs="";
child.stdout.on("data",chunk=>{logs+=chunk.toString()});
child.stderr.on("data",chunk=>{logs+=chunk.toString()});

async function ready(){
 for(let i=0;i<35;i++){
  if(child.exitCode!==null)throw new Error("Next.js server exited before readiness: "+logs);
  try{const r=await fetch(base+"/robots.txt");if(r.ok)return;}catch{}
  await sleep(550);
 }
 throw new Error("Server did not become ready: "+logs);
}
async function check(path,required=[]){
 const res=await fetch(base+path,{redirect:"manual"});
 if(!res.ok)throw new Error(path+": unexpected "+res.status);
 const body=await res.text();
 for(const token of required){if(!body.toLowerCase().includes(token.toLowerCase()))throw new Error(path+": missing "+token);}
 console.log("OK "+path+" ("+res.status+")");
}
try{
 await ready();
 const canonicalRedirect = await fetch(base+"/en/insights", {
   redirect: "manual",
   headers: { Host: "www.mavvix.com", "X-Forwarded-Host": "www.mavvix.com" },
 });
 const target = canonicalRedirect.headers.get("location") ?? "";
 if (![307,308].includes(canonicalRedirect.status) || !target.startsWith("https://mavvix.com/en/insights")) {
   throw new Error("www canonical redirect failed: " + canonicalRedirect.status + " -> " + target);
 }
 console.log("OK www to canonical hostname redirect ("+canonicalRedirect.status+")");
 await check("/ar",['lang="ar"','dir="rtl"','<h1']);
 await check("/ar/demos/lead-flow",["جرّب رحلة العميل بنفسك","INTERACTIVE","استقبال استفسار جديد"]);
 await check("/en/demos/lead-flow",["Explore how an inquiry","INTERACTIVE","A new inquiry"]);
 await check("/ar/offers",["3,900","5,900","8,900","7,900","5,000","/ar/contact"]);
 await check("/en/offers",["landing page","Lead intake","5,000"]);
 await check("/ar/portfolio",["Unsplash","حلول حسب القطاع","id=\"project-experiences\"","/ar/campaigns/home-care","/ar/campaigns/travel","/ar/campaigns/construction"]);
 for (const locale of ["ar","en"]) {
  for (const sector of ["home-care","travel","construction"]) {
   await check("/"+locale+"/campaigns/"+sector,['lang="'+locale+'"','dir="'+(locale==="ar"?"rtl":"ltr")+'"','noindex','id="request"','data-campaign-preview','MAVVIX / PRODUCT WALKTHROUGH',"/"+locale+"/demos/lead-flow","/"+locale+"/offers",locale==="ar"?"اسم الشركة":"Company name"]);
  }
  await check("/"+locale+"/referral-partners",['noindex','id="apply"',locale==="ar"?"إرسال طلب الانضمام":"Submit application"]);
 }
 const unknownSector=await fetch(base+"/en/campaigns/not-a-sector",{redirect:"manual"});
 if(unknownSector.status!==404)throw new Error("Unknown campaign sector should be 404");

 await check("/ar/solutions/maintenance-workshop-management",["Unsplash","نطاق الحل اللي يستحق التقييم"]);
 await check("/en/solutions/training-centers-management",["Unsplash","What a useful scope should include"]);
 await check("/en/portfolio",["Unsplash","Industry solutions","id=\"project-experiences\"","/en/campaigns/home-care","/en/campaigns/travel","/en/campaigns/construction"]);
 await check("/en",['lang="en"','dir="ltr"','/en/insights']);
 await check("/en/insights",["software","/en/insights/offline-vs-cloud-business-software"]);
 await check("/ar/insights/offline-vs-cloud-business-software",['BlogPosting','hreflang','/ar/solutions/field-service-work-orders']);
 await check("/en/solutions/maintenance-workshop-management",['BreadcrumbList','service','/en/contact']);
 await check("/sitemap.xml",["/ar/insights/offline-vs-cloud-business-software","/en/solutions/maintenance-workshop-management","/ar/offers","/en/offers","/ar/demos/lead-flow","/en/demos/lead-flow"]);
 await check("/robots.txt",["sitemap.xml"]);
 const robotsBody = await fetch(base+"/robots.txt").then(r=>r.text());
 if (/^Sitemap:.*\/feed\.xml\s*$/mi.test(robotsBody)) throw new Error("RSS feed must not be declared as XML sitemap");
 await check("/feed.xml",["<rss","ecommerce-order-confirmation-reduce-returns","clinic-appointment-no-show-whatsapp-reminders","repair-center-ticket-tracking-whatsapp-customer-updates","pos-inventory-small-retail-business-guide","company-website-no-leads-landing-page-fix"]);
 await check("/ar/insights/ecommerce-order-confirmation-reduce-returns",["BlogPosting","/ar/services/ecommerce-stores"]);
 await check("/en/insights/company-website-no-leads-landing-page-fix",["BlogPosting","/en/services/business-websites"]);
 await check("/ar/markets",["تطوير برمجيات وأنظمة أعمال","/ar/markets/saudi-arabia","/ar/markets/united-arab-emirates"]);
 await check("/en/markets",["Software and automation for Gulf","/en/markets/saudi-arabia","/en/markets/united-arab-emirates"]);
 await check("/ar/markets/saudi-arabia",["السعودية","/ar/contact","BreadcrumbList","FAQPage"]);
 await check("/en/markets/united-arab-emirates",["Dubai","/en/markets","FAQPage","cta_placement"]);
 await check("/sitemap.xml",["/ar/markets/saudi-arabia","/en/markets/saudi-arabia","/ar/markets/united-arab-emirates","/en/markets/united-arab-emirates"]);
 const bad=await fetch(base+"/api/leads",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({locale:"en",name:"Test Lead",phone:"+201000000000",businessType:"Test Business",requestedService:"Software development",budget:"Test budget",contentReady:"Ready",startTime:"Soon",description:"Testing absent lead webhook handling",preferredContact:"Email"})});
 if(!process.env.LEADS_WEBHOOK_URL && bad.status!==503)throw new Error("Contact endpoint must not accept leads silently; status "+bad.status);
 const capability=await fetch(base+"/api/leads");
 if (!capability.ok) throw new Error("Lead API capability endpoint: "+capability.status);
 const capabilityJson=await capability.json();
 if (typeof capabilityJson.enabled !== "boolean") throw new Error("Lead API capability response must contain enabled boolean");
 if (!process.env.LEADS_WEBHOOK_URL && capabilityJson.enabled !== false) throw new Error("Unconfigured lead endpoint must report disabled");
 const invalidPartner=await fetch(base+"/api/leads", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({locale:"ar",name:"Test"})});
 if (!process.env.LEADS_WEBHOOK_URL && invalidPartner.status!==503) throw new Error("Unconfigured partner endpoint must fail closed");
 console.log("Partner and contact API readiness checked");
}finally{
  // Terminate the whole process group: Next's child server may outlive npm.
  if (child.pid) {
    try { process.kill(-child.pid,"SIGTERM"); } catch { child.kill("SIGTERM"); }
  }
  child.stdout.destroy();
  child.stderr.destroy();
}
