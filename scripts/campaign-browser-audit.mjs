// Browser-only QA for campaign pages (no real lead submissions).
// npm install --no-save playwright && npx playwright install chromium
// SITE_AUDIT_ORIGIN=http://127.0.0.1:3000 node scripts/campaign-browser-audit.mjs
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { chromium } from "playwright";
const origin=(process.env.SITE_AUDIT_ORIGIN||"http://127.0.0.1:3000").replace(/\/$/,"");
const folder=process.env.CAMPAIGN_AUDIT_OUTPUT||"artifacts/campaign-qa";
await mkdir(folder,{recursive:true});
const browser=await chromium.launch({headless:true});
const failures=[];
let passes=0;
try {
 for(const locale of ["ar","en"]) for(const route of ["campaigns/home-care","campaigns/travel","campaigns/construction","referral-partners","portfolio"]) for(const width of [320,390,768,1440]) for(const theme of ["light","dark"]){
  const ctx=await browser.newContext({viewport:{width,height:width<768?844:900},reducedMotion:"reduce",colorScheme:theme});
  const page=await ctx.newPage();
  const errors=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.addInitScript(t=>{localStorage.setItem("mavvix-theme",t);localStorage.setItem("mavvix-analytics-consent-v1","rejected");},theme);
  // Never create or alter real records.
  await page.route("**/api/leads",async r=>{if(r.request().method()!=="GET")await r.abort();else await r.fulfill({json:{enabled:true}});});
  const label=[locale,route.replaceAll("/","-"),width,theme].join("-");
  try {
   const response=await page.goto(origin+"/"+locale+"/"+route,{waitUntil:"domcontentloaded",timeout:30000});
   assert.equal(response?.status(),200);
   assert.equal(await page.locator("html").getAttribute("dir"),locale==="ar"?"rtl":"ltr");
   await page.waitForFunction(expected=>document.documentElement.dataset.theme===expected,theme);
   const fontResult=await page.evaluate(async locale=>{
    await document.fonts.ready;
    const family=getComputedStyle(document.body).fontFamily.split(",")[0].trim();
    const expected=locale==="ar"?"tajawal":"manrope";
    const faces=await document.fonts.load("700 18px "+family,locale==="ar"?"مافكس للبرمجيات":"Mavvix Software");
    return {family,expected,loaded:faces.filter(f=>f.status==="loaded").length};
   },locale);
   assert.ok(fontResult.family.toLowerCase().includes(fontResult.expected),"Unexpected typeface: "+fontResult.family);
   assert.ok(fontResult.loaded>0,"Typeface must actually load");
   assert.equal(await page.locator("html").getAttribute("data-theme"),theme);
   assert.equal(await page.locator("h1").count(),1);
   assert.equal(await page.locator('a.fixed[href*="wa.me"]').count(),0,"Floating chat must not cover conversion or portfolio controls");
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
   assert.equal(overflow,false,"Horizontal overflow");
   if(route==="portfolio"){
    const gallery=page.locator("#project-experiences");
    assert.equal(await gallery.locator("[data-project-experience]").count(),3);
    for(const sector of ["home-care","travel","construction"]){
     assert.equal(await gallery.locator(`[data-project-experience="${sector}"] a`).getAttribute("href"),"/"+locale+"/campaigns/"+sector);
    }
    assert.equal(await page.locator("#industry-solutions-title").count(),1);
    const explorer=page.locator("[data-portfolio-explorer]");
    await explorer.locator("[data-portfolio-filter=ecommerce]").click();
    await explorer.locator("[data-portfolio-count='1']").waitFor();
    assert.equal(await explorer.locator("[data-portfolio-results] article").count(),1);
    assert.equal(await explorer.locator("[data-portfolio-filter=ecommerce]").getAttribute("aria-pressed"),"true");
    await explorer.locator("[data-portfolio-search]").fill("zz-no-match-fixture");
    await explorer.locator("[data-portfolio-empty]").waitFor();
    await explorer.locator("[data-portfolio-reset]").click();
    await explorer.locator("[data-portfolio-count='6']").waitFor();
    await explorer.locator("[data-portfolio-search]").fill(locale==="ar"?"واتساب":"WhatsApp");
    await explorer.locator("[data-portfolio-count='3']").waitFor();
    assert.equal(await explorer.locator("[data-portfolio-results] article").count(),3);
    await explorer.locator("[data-portfolio-reset]").click();
    await explorer.locator("[data-portfolio-count='6']").waitFor();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,"Portfolio filter overflow");
    const images=explorer.locator("[data-portfolio-results] article img");
    assert.equal(await images.count(),6,"All six solution visuals must be present");
    for(let i=0;i<await images.count();i++){
     const image=images.nth(i);
     await image.scrollIntoViewIfNeeded();
     await image.evaluate(async img=>{await img.decode();});
     assert.ok(await image.evaluate(img=>img.complete&&img.naturalWidth>0),"Portfolio image did not load");
    }
   }else{
   const target=page.locator(route.startsWith("campaigns")?"#request":"#apply");
   assert.equal(await target.count(),1);
   assert.ok(await target.locator("form").count(),"Missing form");
   if(route.startsWith("campaigns")){
    const demo=page.locator("[data-campaign-preview]");
    assert.equal(await demo.count(),1);
    const qualification=target.locator("fieldset[data-required-qualification]");
    assert.equal(await qualification.count(),1);
    assert.ok(await qualification.isVisible(),"Required qualification must be visible");
    assert.equal(await qualification.locator("details,summary").count(),0,"Mandatory fields must never collapse");
    for(const name of ["role","businessType","budget","startTime"]){const field=qualification.locator(`[name="${name}"]`);assert.equal(await field.count(),1);assert.ok(await field.isVisible());assert.equal(await field.getAttribute("required"),"");}
    assert.equal(await target.locator('input[autocomplete="organization"]').count(),1);

    await demo.getByRole("button",{name:locale==="ar"?"جرّب طلب الخدمة":"Try an enquiry",exact:true}).click();
    await demo.getByRole("button",{name:locale==="ar"?"محاكاة إرسال الطلب":"Simulate submission",exact:true}).click();
    await demo.getByRole("button",{name:locale==="ar"?"إعادة التجربة":"Restart demo",exact:true}).click();
    assert.ok(await demo.getByRole("button",{name:locale==="ar"?"جرّب طلب الخدمة":"Try an enquiry",exact:true}).isVisible());
   }
   }
   assert.deepEqual(errors,[],"Uncaught browser errors");
   await page.evaluate(()=>window.scrollTo(0,0));
   if(width===390||width===1440)await page.screenshot({path:folder+"/"+label+".png",fullPage:true,animations:"disabled"});
   passes++;console.log("PASS "+label);
  }catch(e){failures.push({label,error:String(e)});console.error("FAIL "+label+" "+e);}
  finally{await ctx.close();}
 }
}finally{await browser.close();}
console.log(JSON.stringify({passes,failures},null,2));
if(failures.length)process.exitCode=1;
