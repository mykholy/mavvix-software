// Internal evidence only. Do not publish captures without approval.
// No authentication, no forms, no POST requests, no private/admin URLs.
import {mkdir,writeFile} from "node:fs/promises";
import {chromium} from "playwright";
const projects=[
 ["home-care","https://elsawah.mavvix.com/ar"],
 ["travel","https://egypt-hidden-wonders.mavvix.com/en"],
 ["construction","https://concept.mavvix.com/ar"]
];
const out="artifacts/project-evidence";
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true});
const results=[];
try{
 for(const [id,url] of projects)for(const width of [390,1440]){
  const ctx=await browser.newContext({viewport:{width,height:width===390?844:900},reducedMotion:"reduce"});
  const page=await ctx.newPage();
  try{
   await ctx.route("**/*",r=>["GET","HEAD","OPTIONS"].includes(r.request().method())?r.continue():r.abort());
   const res=await page.goto(url,{waitUntil:"domcontentloaded",timeout:30000});
   if(res?.status()!==200||new URL(page.url()).origin!==new URL(url).origin)throw Error("Unexpected response or redirect");
   await page.evaluate(()=>document.fonts.ready);
   if(!(await page.locator("h1").count()))throw Error("Missing primary heading; manual verification needed");
   await page.screenshot({path:out+"/"+id+"-"+width+".png",animations:"disabled"});
   results.push({id,url,width,status:res.status(),title:await page.title(),capturedAt:new Date().toISOString(),file:id+"-"+width+".png",publication:"pending approval"});
  }catch(e){results.push({id,url,width,error:String(e),publication:"blocked"});}
  finally{await ctx.close();}
 }
}finally{await browser.close();}
await writeFile(out+"/manifest.json",JSON.stringify(results,null,2)+"\n");
console.log(JSON.stringify(results,null,2));
if(results.some(r=>r.error))process.exitCode=1;
