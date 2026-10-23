/**
 * Live-only site audit. Read-only by default:
 *   node scripts/live-audit.mjs
 * Non-lead website checks only: no POST requests or contact-form tests.
 * Expected release: EXPECTED_COMMIT=<full-main-sha> node scripts/live-audit.mjs
 * No GitHub credentials, site passwords or private data are required.
 */
const origin = process.env.LIVE_SITE_ORIGIN || "https://mavvix.com";
const timeoutMs = 18000;
const fail = [];
const warnings = [];
async function request(url,options={}){
  return fetch(url,{signal:AbortSignal.timeout(timeoutMs),...options});
}
async function check(label, fn){
  try {
    const result=await fn();
    console.log("PASS "+label+(result?" | "+result:""));
  } catch(e) {
    fail.push(label+": "+String(e?.message??e));
    console.error("FAIL "+fail.at(-1));
  }
}
async function main(){
  let paths=[];
  await check("robots.txt",async()=>{
    const r=await request(origin+"/robots.txt");
    const data=await r.text();
    if(r.status!==200||!data.includes("sitemap.xml")) throw new Error("status="+r.status+" missing sitemap");
    if(/^Sitemap:.*\/feed\.xml\s*$/mi.test(data))throw new Error("RSS feed incorrectly declared as XML sitemap");
    return "HTTP "+r.status;
  });
  await check("sitemap.xml valid URL inventory",async()=>{
    const r=await request(origin+"/sitemap.xml");
    const xml=await r.text();
    paths=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
    if(r.status!==200||!xml.includes("<urlset")||paths.length<60)throw new Error("status="+r.status+", entries="+paths.length);
    const uniq=new Set(paths);if(uniq.size!==paths.length)throw new Error("duplicate URL(s)");
    if(paths.some(x=>!x.startsWith(origin+"/")))throw new Error("noncanonical hostname in sitemap");
    for(const must of ["/ar/insights","/en/insights","/ar/solutions","/en/solutions","/en/partners","/ar/demos/lead-flow","/en/demos/lead-flow"])if(!paths.includes(origin+must))throw new Error("missing "+must);
    return paths.length+" unique canonical URLs";
  });
  const batches=[];
  for(let i=0;i<paths.length;i+=7)batches.push(paths.slice(i,i+7));
  let checked=0, missingMeta=0;
  for(const batch of batches){
    const results=await Promise.all(batch.map(async url=>{
      try{
        const r=await request(url);
        if(r.status!==200)throw new Error("HTTP "+r.status);
        const html=await r.text();
        const canonical=html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
        if(canonical!==url)throw new Error("canonical="+canonical);
        if(!/<h1\b/i.test(html))warnings.push("Missing H1 "+url);
        if(!/hreflang="ar"/i.test(html)||!/hreflang="en"/i.test(html))missingMeta++;
        checked++;
      } catch(e){fail.push(url+": "+String(e?.message??e))}
    }));
    void results;
  }
  console.log("PASS HTTP/Canonical "+checked+"/"+paths.length);
  if(missingMeta)warnings.push("Missing hreflang on "+missingMeta+" pages");
  for(const path of ["/visuals/hero-workflow.svg","/visuals/editorial-library.svg","/visuals/operations-map.svg","/visuals/ai-team-concept.webp","/opengraph-image","/brand/logo-light.png","/brand/logo-dark.png","/brand/icon-192.png","/favicon.ico"]){
    await check("asset "+path,async()=>{
      const r=await request(origin+path);if(r.status!==200)throw new Error("HTTP "+r.status);
      const type=r.headers.get("content-type")||"";
      if(!/image\//i.test(type))throw new Error("type="+type);
      return type;
    });
  }
  await check("production Git revision marker",async()=>{
    const r=await request(origin+"/release.json?verify="+Date.now(),{cache:"no-store",headers:{"Accept":"application/json"}});
    if(r.status!==200)throw new Error("release.json HTTP "+r.status+" — check Hostinger build/deployment");
    const v=await r.json();
    if(!/^[a-f0-9]{40}$/i.test(v.commit??""))
      throw new Error("No verifiable Git commit in release marker: "+JSON.stringify(v)+"; check Hostinger Git checkout/RELEASE_SHA");
    const expected=process.env.EXPECTED_COMMIT?.trim()?.toLowerCase();
    if(expected&&!/^[a-f0-9]{40}$/.test(expected))throw new Error("EXPECTED_COMMIT must be a full 40-character SHA");
    if(expected&&expected!==v.commit.toLowerCase())throw new Error("Old revision: live "+v.commit+" but expected "+expected);
    if(!v.builtAt||Number.isNaN(Date.parse(v.builtAt)))throw new Error("Invalid build timestamp");
    return v.commit+" / "+v.builtAt;
  });
  await check("new editorial pages in XML sitemap",async()=>{
    for(const slug of [
      "ecommerce-order-confirmation-reduce-returns",
      "clinic-appointment-no-show-whatsapp-reminders",
      "repair-center-ticket-tracking-whatsapp-customer-updates",
      "pos-inventory-small-retail-business-guide",
      "company-website-no-leads-landing-page-fix",
    ])for(const locale of ["ar","en"]){
      if(!paths.includes(origin+"/"+locale+"/insights/"+slug))
        throw new Error("missing "+locale+"/"+slug);
    }
    return "10 localized new articles indexed in sitemap";
  });
  for(const locale of ["ar","en"]){
    await check("recent layout and navigation "+locale,async()=>{
      const r=await request(origin+"/"+locale);
      if(r.status!==200)throw new Error("HTTP "+r.status);
      const html=await r.text();
      if(!html.includes('href="#main-content"'))throw new Error("keyboard skip link missing — old Hostinger build?");
      for(const path of ["about","process","faq","privacy-policy","terms","refund-policy"])
        if(!html.includes('href="/'+locale+'/'+path+'"'))throw new Error("Footer link missing "+path);
      return "skip link and six secondary footer destinations";
    });
    await check("article sharing "+locale,async()=>{
      const r=await request(origin+"/"+locale+"/insights/ecommerce-order-confirmation-reduce-returns");
      if(r.status!==200)throw new Error("HTTP "+r.status);
      const html=await r.text();
      if(!(html.includes(locale==="ar"?"شارك الدليل":"Share this guide")))
        throw new Error("Article share UI absent — old build?");
      return "article share controls found";
    });
    await check("ecommerce sector artwork "+locale,async()=>{
      const r=await request(origin+"/"+locale+"/solutions/ecommerce-order-operations");
      if(r.status!==200)throw new Error("HTTP "+r.status);
      const html=await r.text();
      if(!html.includes("ecommerce-hero-storefront-cart-checkout.webp"))
        throw new Error("Approved dedicated WebP artwork absent — old build?");
      return "dedicated ecommerce artwork found";
    });
  }
  await check("bilingual RSS feed",async()=>{
    const r=await request(origin+"/feed.xml");
    const xml=await r.text();
    if(r.status!==200)throw new Error("RSS HTTP "+r.status);
    if(!/application\/rss\+xml/.test(r.headers.get("content-type")??""))
      throw new Error("Unexpected RSS Content-Type "+r.headers.get("content-type"));
    if(!xml.includes("<rss ")||!xml.includes("xmlns:atom="))
      throw new Error("Invalid RSS envelope");
    const count=(xml.match(/<item>/g)??[]).length;
    if(count<36)throw new Error("Expected at least 36 bilingual articles; got "+count);
    return count+" RSS entries";
  });
  await check("portfolio visuals and label",async()=>{
    const r=await request(origin+"/ar/portfolio");
    const html=await r.text();
    if(r.status!==200)throw new Error("portfolio HTTP "+r.status);
    if(html.includes("الصورة:"))throw new Error("Old image label still displayed");
    if(!html.includes("whatsapp-automation-lead-intake-chat-crm"))
      throw new Error("Branded portfolio assets absent; old build likely served");
    return "No old photo label and correct lead-CRM imagery";
  });
  for(const img of [
    "/images/mavvix/00-homepage/home-hero-egypt-business-team.webp",
    "/images/mavvix/01-whatsapp-automation/whatsapp-automation-lead-intake-chat-crm.webp",
    "/images/mavvix/02-lead-management/lead-management-detailed-pipeline-dashboard.webp",
    "/images/mavvix/05-business-websites/business-websites-hero-desktop-mobile.webp",
    "/images/mavvix/06-ecommerce/ecommerce-hero-storefront-cart-checkout.webp",
    "/images/mavvix/10-clinics-appointments/clinics-hero-patient-booking-and-routing.webp",
  ]) {
    await check("branded WebP "+img,async()=>{
      const r=await request(origin+img);
      if(r.status!==200)throw new Error("HTTP "+r.status);
      if(!String(r.headers.get("content-type")).startsWith("image/webp"))
        throw new Error("Incorrect image media type: "+r.headers.get("content-type"));
      return "HTTP 200 / image/webp";
    });
  }
  for(const w of warnings)console.warn("WARN "+w);
  console.log(JSON.stringify({checkedPages:checked,total:paths.length,failures:fail.length,warnings:warnings.length}));
  if(fail.length)process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1;});
