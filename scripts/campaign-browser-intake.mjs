// End-to-end browser submission against a disposable local SQLite fixture.
import {spawn} from "node:child_process";
import {once} from "node:events";
import {mkdtempSync,rmSync} from "node:fs";
import {dirname,join} from "node:path";
import {randomBytes} from "node:crypto";
import {setTimeout as sleep} from "node:timers/promises";
import assert from "node:assert/strict";
import {chromium} from "playwright";
import {hashPassword} from "../src/lib/leads/auth.mjs";
import {openSqlite} from "../src/lib/leads/sqlite.mjs";
const base="http://127.0.0.1:4179";
const dir=mkdtempSync(join(dirname(process.cwd()),".mavvix-browser-intake-"));
const dbPath=join(dir,"leads.sqlite");
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port","4179"],{env:{...process.env,NODE_ENV:"production",NEXT_PUBLIC_SITE_URL:base,LEADS_STORAGE:"sqlite",LEADS_SQLITE_PATH:dbPath,LEADS_SQLITE_DURABLE:"true",LEADS_INTAKE_ENABLED:"true",LEADS_SESSION_SECRET:randomBytes(32).toString("hex"),LEADS_ADMIN_PASSWORD_HASH:await hashPassword("Fixture "+randomBytes(16).toString("hex")),LEADS_NOTIFY_RESEND_KEY:"",LEADS_NOTIFY_TO:"",LEADS_NOTIFY_FROM:"",MAVVIX_CONTROL_TOKEN:"",LEADS_TRUSTED_IP_HEADER:""},stdio:["ignore","pipe","pipe"]});
let logs="",browser;
server.stdout.on("data",b=>logs+=b);server.stderr.on("data",b=>logs+=b);
try {
 let ready=false;
 for(let i=0;i<60;i++){try{const r=await fetch(base+"/api/leads");if(r.ok&&(await r.json()).enabled===true){ready=true;break;}}catch{}await sleep(500);}
 assert.ok(ready,"Local fixture not ready: "+logs.slice(-2000));
 browser=await chromium.launch({headless:true});
 for(const locale of ["ar","en"]) for(const kind of ["campaign","referral"]){
  const ar=locale==="ar";
  const ctx=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce"});
  const page=await ctx.newPage();
  try {
   await page.addInitScript(()=>{localStorage.setItem("mavvix-analytics-consent-v1","rejected");});
   // External network and all non-local submissions are blocked.
   await ctx.route("**/*",r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
   const keys=[];let receipt="",routeError="",readyChecks=0;
   await page.route("**/api/leads",async route=>{
    if(route.request().method()!=="POST"){readyChecks++;await route.continue();return;}
    try {
    keys.push(route.request().headers()["idempotency-key"]);
    assert.ok(readyChecks>0,"Visitor readiness GET must precede submission");
    const headers=await route.request().allHeaders();
    assert.match(headers.cookie||"",/__Host-mavvix-visitor=/,"Browser must send signed visitor cookie");
    const response=await route.fetch();
    if(keys.length===1){
     assert.equal(response.status(),201);
     receipt=(await response.json()).requestId;
     // Real database write succeeded, but simulate lost acknowledgement.
     await route.fulfill({status:503,json:{ok:false}});
    }else{
     assert.equal(response.status(),200);
     assert.equal((await response.json()).requestId,receipt);
     await route.fulfill({response});
    }
    }catch(error){routeError=String(error);await route.fulfill({status:500,json:{ok:false}});}
   });
   const url=base+"/"+locale+"/"+(kind==="campaign"?"campaigns/home-care":"referral-partners")+"?utm_source=qa-fixture&utm_campaign=browser-intake";
   await page.goto(url,{waitUntil:"domcontentloaded"});
   const form=page.locator(kind==="campaign"?"#request form":"#apply form");
   if(kind==="campaign"){
    await form.locator('input[name="name"]').fill("Fixture Customer");
    await form.locator('select[name="requestedService"]').selectOption({index:1});
    await form.locator('input[name="phone"]').fill("0000000000");
    await form.locator("textarea").fill("Disposable test request for a business website.");
    await form.locator('input[autocomplete="organization"]').fill("Fixture Company");
    const role=form.getByRole("combobox",{name:ar?"دورك في اتخاذ القرار":"Decision-making role",exact:true});
    assert.equal(await role.getAttribute("name"),"role");
    await role.selectOption("owner");
    await form.locator('input[name="businessType"]').fill("Fixture business");
    await form.locator('select[name="budget"]').selectOption({index:2});
    await form.locator('select[name="startTime"]').selectOption({index:2});
   }else{
    await form.locator('input[name="name"]').fill("Fixture Partner");
    await form.locator('input[name="phone"]').fill("0000000000");
    await form.locator('input[name="region"]').fill("Fixture region");
    await form.locator('select[name="experience"]').selectOption({index:1});
    await form.locator('select[name="role"]').selectOption({index:1});
    await form.locator('textarea[name="network"]').fill("Fixture professional business network");
    assert.equal(await form.locator('input[name="consent"]').evaluate(el=>el.checkValidity()),false,"Consent is required before referral submission");
    await form.locator('button[type="submit"]').click();
    assert.equal(keys.length,0,"No submission before consent");
    await form.locator('input[name="consent"]').check();
   }
   const submit=form.locator('button[type="submit"]');
   await page.waitForFunction(()=>{const s=document.querySelector('main form button[type="submit"]');return s&&!s.disabled;});
   assert.deepEqual(await form.evaluate(f=>Array.from(f.querySelectorAll(":invalid")).map(el=>el.name||el.tagName)),[],"All fixture controls must be valid");
   await submit.click();
   try{await form.locator('[role="alert"]').waitFor({state:"visible"});}catch(e){throw Error("Expected simulated receipt failure; POST attempts="+keys.length+"; route="+routeError+"; "+String(e));}
   assert.equal(routeError,"","Local fixture must return expected response");
   assert.equal(keys.length,1);
   assert.equal(await form.locator('[role="status"]').count(),0);
   const event=kind==="campaign"?"generate_lead":"referral_application_success";
   const countEvent=()=>page.evaluate(name=>(window.dataLayer||[]).filter(x=>x?.event===name).length,event);
   assert.equal(await countEvent(),0,"Must not record conversion before receipt");
   await submit.click();
   await form.locator('[role="status"]').waitFor({state:"visible"});
   assert.ok((await form.locator('[role="status"]').innerText()).includes(receipt));
   assert.equal(routeError,"");assert.equal(keys.length,2);assert.equal(keys[0],keys[1]);
   assert.equal(await countEvent(),1);
   if(kind==="referral")assert.equal(await page.evaluate(()=>(window.dataLayer||[]).filter(x=>x?.event==="generate_lead").length),0);
   if(kind==="referral")assert.ok(readyChecks>=2,"Referral retry rechecks intake without changing idempotency key");
   console.log("PASS browser intake, signed visitor cookie, retry, receipt and conversion "+locale+" "+kind);
  }finally{await ctx.close();}
 }
 const store=openSqlite(dbPath);
 try{
  const rows=await store.list({limit:20});assert.equal(rows.length,4,"Exactly one stored row per application");
  assert.equal(rows.filter(r=>r.data.requestedService==="Referral partner application").length,2);
  for(const r of rows){assert.equal(r.data.attribution.utmSource,"qa-fixture");assert.equal(r.data.attribution.utmCampaign,"browser-intake");}
  console.log("PASS durable SQLite persistence, attribution and deduplication (4 rows)");
 }finally{store.close();}
}finally{
 if(browser)await browser.close();
 if(server.exitCode===null){server.kill("SIGTERM");await once(server,"exit");}
 rmSync(dir,{recursive:true,force:true});
}
