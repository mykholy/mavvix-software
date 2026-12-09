import {chromium} from "playwright";
import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
import {setTimeout as sleep} from "node:timers/promises";
const projects={
 nursing:{repo:"mykholy/mavvix-elsawah-home-nursing",revision:"4be381a557cd86146a00bb500c30d3a80173d7c4",routes:["/ar","/en"]},
 travel:{repo:"mykholy/mavvix-egypt-hidden-wonders",revision:"502d42b5fbd64ddee8430c88184ce28daf32ee35",routes:["/en","/zh"]}
};
const key=process.argv[2],project=projects[key];assert.ok(project,"Unknown project");
const base="http://127.0.0.1:4187",out="artifacts/seeded-projects/"+key;
await mkdir(out,{recursive:true});
let ready=false;
for(let i=0;i<80;i++){try{if((await fetch(base+project.routes[0])).ok){ready=true;break;}}catch{}await sleep(500);}
assert.ok(ready,"Isolated project unavailable");
const browser=await chromium.launch({headless:true}),results=[];
try{
 for(const route of project.routes)for(const width of [390,1440]){
  const ctx=await browser.newContext({viewport:{width,height:width===390?844:900},reducedMotion:"reduce"});
  try{
   await ctx.route("**/*",r=>new URL(r.request().url()).origin===base&&["GET","HEAD"].includes(r.request().method())?r.continue():r.abort());
   const page=await ctx.newPage(),res=await page.goto(base+route,{waitUntil:"domcontentloaded"});
   assert.equal(res.status(),200);assert.equal(new URL(page.url()).origin,base);
   await page.locator("h1").first().waitFor({state:"visible"});
   await page.evaluate(()=>document.fonts.ready);
   // Permanently label the internal artifact, without modifying project source.
   await page.evaluate(()=>{const n=document.createElement("div");n.textContent="MAVVIX • LOCAL SEEDED PREVIEW • NOT LIVE / INTERNAL REVIEW";Object.assign(n.style,{position:"fixed",bottom:"0",left:"0",right:"0",background:"#08132D",color:"#fff",font:"bold 11px sans-serif",textAlign:"center",padding:"7px",zIndex:"2147483647",pointerEvents:"none"});document.body.append(n);});
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
   const file=route.slice(1)+"-"+width+".png";
   await page.screenshot({path:out+"/"+file,fullPage:true,animations:"disabled"});
   results.push({route,width,file,overflow,source:"local seeded preview",publication:"pending client approval"});
  }catch(error){results.push({route,width,error:String(error)});}finally{await ctx.close();}
 }
}finally{await browser.close();}
await writeFile(out+"/manifest.json",JSON.stringify({...project,liveDeploymentVerified:false,capturedAt:new Date().toISOString(),results},null,2));
console.log(JSON.stringify(results,null,2));
if(results.some(x=>x.error||x.overflow))process.exitCode=1;
