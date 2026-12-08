// Authenticated browser QA on a disposable local database; no production contacts.
import {spawn} from "node:child_process";
import {once} from "node:events";
import {mkdir,mkdtemp,rm} from "node:fs/promises";
import {dirname,join} from "node:path";
import {randomBytes,randomUUID} from "node:crypto";
import {setTimeout as sleep} from "node:timers/promises";
import assert from "node:assert/strict";
import {chromium} from "playwright";
import {hashPassword} from "../src/lib/leads/auth.mjs";
const base="http://127.0.0.1:4180",dir=await mkdtemp(join(dirname(process.cwd()),".mavvix-crm-qa-")),password="Fixture only "+randomBytes(16).toString("hex");
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port","4180"],{env:{...process.env,NODE_ENV:"production",NEXT_PUBLIC_SITE_URL:base,LEADS_STORAGE:"sqlite",LEADS_SQLITE_PATH:join(dir,"leads.sqlite"),LEADS_SQLITE_DURABLE:"true",LEADS_INTAKE_ENABLED:"true",LEADS_SESSION_SECRET:randomBytes(32).toString("hex"),LEADS_ADMIN_PASSWORD_HASH:await hashPassword(password),LEADS_NOTIFY_RESEND_KEY:"",LEADS_NOTIFY_TO:"",LEADS_NOTIFY_FROM:"",MAVVIX_CONTROL_TOKEN:"",LEADS_TRUSTED_IP_HEADER:""},stdio:["ignore","pipe","pipe"]});
let logs="",browser;
server.stdout.on("data",b=>logs+=b);server.stderr.on("data",b=>logs+=b);
try{
 let ready=false;for(let i=0;i<60;i++){try{const r=await fetch(base+"/api/leads");if(r.ok&&(await r.json()).enabled){ready=true;break;}}catch{}await sleep(500);}
 assert.ok(ready,"Fixture not ready: "+logs.slice(-1000));
 const body={locale:"ar",name:"Fixture Customer",phone:"0000000000",requestedService:"صفحة هبوط",description:"Disposable local CRM fixture"};
 for(const name of ["Fixture Customer","Fixture Second"]){const r=await fetch(base+"/api/leads",{method:"POST",headers:{Origin:base,"Content-Type":"application/json","Idempotency-Key":randomUUID()},body:JSON.stringify({...body,name})});assert.equal(r.status,201);}
 const referral=await fetch(base+"/api/leads",{method:"POST",headers:{Origin:base,"Content-Type":"application/json","Idempotency-Key":randomUUID()},body:JSON.stringify({...body,name:"Fixture Referral",requestedService:"Referral partner application",growthContext:{kind:"referral",region:"Fixture Region",experience:"Sales",role:"Referral only",network:"Local fixture business network",consent:true}})});assert.equal(referral.status,201);
 browser=await chromium.launch({headless:true});await mkdir("artifacts/crm-qa",{recursive:true});
 for(const width of [320,390,768,1440]){
  const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce"});
  try{
   await ctx.route("**/*",r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
   const page=await ctx.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base+"/admin/leads");await page.waitForURL("**/admin/login");
   await page.locator("#admin-password").fill(password);await page.getByRole("button",{name:"دخول لوحة التحكم"}).click();await page.waitForURL("**/admin/dashboard");
   const acquisition=page.getByRole("region",{name:"أنواع الطلبات",exact:true});
   await acquisition.waitFor();
   await page.waitForFunction(()=>{const el=document.querySelector('[aria-label="أنواع الطلبات"]');return el&&Array.from(el.querySelectorAll(".tabular-nums")).map(x=>Number(x.textContent.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)))).join(",")==="2,1,0";});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,"Dashboard horizontal overflow");
   await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:"artifacts/crm-qa/dashboard-"+width+".png",fullPage:true,animations:"disabled"});
   console.log("PASS dashboard customer/referral/agency mix "+width);
   await acquisition.locator('a[href="/admin/leads?kind=referral"]').click();
   await page.waitForURL("**/admin/leads?kind=referral");
   await page.getByText("Fixture Referral",{exact:true}).waitFor();
   assert.equal(await page.getByRole("combobox",{name:"نوع الطلب",exact:true}).inputValue(),"referral");
   assert.equal(await page.getByText("Fixture Customer",{exact:true}).count(),0);
   await page.getByRole("button",{name:"مسح الفلاتر",exact:true}).click();
   await page.getByText("Fixture Customer",{exact:true}).waitFor();
   console.log("PASS dashboard to filtered CRM queue "+width);
   await page.getByRole("button",{name:"مسار الفرص",exact:true}).click();
   const pipeline=page.locator('[aria-label="مسار الفرص"]');
   assert.equal(await pipeline.locator("section").count(),5);
   const status=pipeline.getByRole("combobox",{name:"حالة طلب Fixture Customer",exact:true});
   const next=await status.inputValue()==="qualified"?"contacted":"qualified";
   await status.selectOption(next);
   await page.getByText("تم تحديث حالة الطلب.",{exact:true}).waitFor();
   await page.getByRole("button",{name:"بطاقات",exact:true}).click();
   assert.equal(await page.getByRole("combobox",{name:"حالة طلب Fixture Customer",exact:true}).inputValue(),next);
   await page.getByRole("button",{name:"مسار الفرص",exact:true}).click();
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,"CRM horizontal overflow");
   assert.deepEqual(errors,[]);
   await page.evaluate(()=>scrollTo(0,0));
   await page.screenshot({path:"artifacts/crm-qa/pipeline-"+width+".png",fullPage:true,animations:"disabled"});
   console.log("PASS authenticated CRM pipeline and status persistence "+width);
  }finally{await ctx.close();}
 }
}finally{if(browser)await browser.close();if(server.exitCode===null){server.kill("SIGTERM");await once(server,"exit");}await rm(dir,{recursive:true,force:true});}
