import {chromium} from "playwright";
import {mkdir,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {setTimeout as sleep} from "node:timers/promises";
const base="http://127.0.0.1:4183",out="artifacts/local-project-evidence";
await mkdir(out,{recursive:true});
let ready=false;
for(let i=0;i<40;i++){try{if((await fetch(base+"/ar/index.html")).ok){ready=true;break;}}catch{}await sleep(250);}
assert.ok(ready,"Offline export server unavailable");
const browser=await chromium.launch({headless:true}),results=[];
try{
 for(const locale of ["ar","en"])for(const width of [390,1440])for(const route of ["index","projects"]){
  const ctx=await browser.newContext({viewport:{width,height:width===390?844:900},reducedMotion:"reduce"});
  try{
   await ctx.route("**/*",r=>new URL(r.request().url()).origin===base&&["GET","HEAD"].includes(r.request().method())?r.continue():r.abort());
   const page=await ctx.newPage();
   const url=base+"/"+locale+"/"+route+".html";
   const res=await page.goto(url,{waitUntil:"domcontentloaded"});
   assert.equal(res.status(),200);
   assert.equal(await page.locator('html[data-preview="true"]').count(),1);
   await page.locator("h1").first().waitFor({state:"visible"});
   await page.evaluate(()=>document.fonts.ready);
   assert.equal(await page.locator("#offline").count(),1,"Offline label must remain");
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
   const file="concept-"+locale+"-"+route+"-"+width+".png";
   await page.screenshot({path:out+"/"+file,animations:"disabled",fullPage:true});
   results.push({locale,width,route,file,overflow,source:"local seeded offline export",publication:"pending approval"});
  }catch(error){results.push({locale,width,route,error:String(error),publication:"blocked"});}
  finally{await ctx.close();}
 }
}finally{await browser.close();}
await writeFile(out+"/manifest.json",JSON.stringify({repository:"mykholy/mavvix-concept-engineering",revision:"d6c4ec1f9267fa4a9400bb25b559390192f4d011",capturedAt:new Date().toISOString(),liveDeploymentVerified:false,results},null,2));
console.log(JSON.stringify(results,null,2));
if(results.some(r=>r.error||r.overflow))process.exitCode=1;
