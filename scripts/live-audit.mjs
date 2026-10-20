/**
 * Live-only site audit. Read-only by default:
 *   node scripts/live-audit.mjs
 * Optional deliberately marked QA lead:
 *   node scripts/live-audit.mjs --lead-probe
 *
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
  await check("contact API invalid data rejected",async()=>{
    const r=await request(origin+"/api/leads",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({})});
    if(r.status!==400)throw new Error("HTTP "+r.status+" expected 400");
    return "HTTP 400";
  });
  if(process.argv.includes("--lead-probe")){
    await check("contact API explicitly labelled QA lead",async()=>{
      const r=await request(origin+"/api/leads",{
        method:"POST",headers:{"content-type":"application/json"},
        body:JSON.stringify({
          locale:"en",
          name:"MAVVIX SITE QA TEST",
          phone:"+201000000000",
          email:"no-reply@example.invalid",
          businessType:"Website QA: disregard",
          requestedService:"QA TEST: not a sales inquiry",
          currentLink:origin,
          budget:"QA only",
          contentReady:"QA only",
          startTime:"QA only",
          description:"TEST ONLY: automated site delivery check; please ignore. No customer or purchase request.",
          preferredContact:"Email",
        }),
      });
      const data=await r.text();
      // This reports what the public API acknowledges, NOT whether staff have
      // seen the lead in the CRM or received a notification.
      if(r.status!==200)throw new Error("HTTP "+r.status+" body="+data.slice(0,200));
      return "HTTP 200 webhook acknowledgement (inbox delivery not verified)";
    });
  }
  for(const w of warnings)console.warn("WARN "+w);
  console.log(JSON.stringify({checkedPages:checked,total:paths.length,failures:fail.length,warnings:warnings.length}));
  if(fail.length)process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1;});
