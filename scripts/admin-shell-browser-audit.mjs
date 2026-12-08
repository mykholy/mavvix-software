// Authenticated browser QA on a disposable local database; no production contacts.
import {spawn} from "node:child_process";
import {once} from "node:events";
import {mkdir,mkdtemp,rm} from "node:fs/promises";
import {dirname,join} from "node:path";
import {randomBytes} from "node:crypto";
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
 browser=await chromium.launch({headless:true});await mkdir("artifacts/admin-shell-qa",{recursive:true});
 for(const width of [320,390,768,1440]){
  const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:"reduce"});
  try{
   await ctx.route("**/*",r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
   const page=await ctx.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base+"/admin/leads");await page.waitForURL("**/admin/login");
   await page.locator("#admin-password").fill(password);await page.getByRole("button",{name:"دخول لوحة التحكم"}).click();await page.waitForURL("**/admin/dashboard");
   const mobile=width<1024;
   const toggle=page.locator('button[aria-controls="admin-navigation"]');
   const navigation=page.locator(mobile?"#admin-navigation":"#admin-desktop-navigation");
   if(mobile){
    assert.equal(await toggle.getAttribute("aria-expanded"),"false");
    assert.equal(await navigation.isVisible(),false);
    await toggle.click();
    await navigation.waitFor({state:"visible"});
    assert.equal(await navigation.evaluate(el=>el.matches(":modal")),true,"Drawer must be native modal");
    assert.equal(await toggle.getAttribute("aria-expanded"),"true");
    const close=navigation.getByRole("button",{name:"إغلاق القائمة",exact:true});
    await page.waitForFunction(()=>document.activeElement?.getAttribute("aria-label")==="إغلاق القائمة",null,{timeout:10000});
    await navigation.getByRole("button",{name:"تسجيل الخروج",exact:true}).focus();
    await page.keyboard.press("Tab");
    assert.equal(await navigation.locator("a").first().evaluate(el=>el===document.activeElement),true);
    await page.screenshot({path:"artifacts/admin-shell-qa/open-"+width+".png",animations:"disabled"});
    await page.keyboard.press("Escape");
    await navigation.waitFor({state:"hidden"});
    assert.equal(await toggle.getAttribute("aria-expanded"),"false");
    await page.waitForFunction(()=>document.activeElement?.getAttribute("aria-label")==="فتح القائمة",null,{timeout:10000});
    await toggle.click();await close.click();await navigation.waitFor({state:"hidden"});
   }else{
    assert.equal(await navigation.isVisible(),true);
    assert.equal(await toggle.isVisible(),false);
    assert.equal(await navigation.getAttribute("aria-modal"),null);
   }
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
   assert.deepEqual(errors,[]);
   await page.screenshot({path:"artifacts/admin-shell-qa/closed-"+width+".png",animations:"disabled"});
   console.log("PASS admin shell keyboard navigation and responsive layout "+width);
  }finally{await ctx.close();}
 }
}finally{if(browser)await browser.close();if(server.exitCode===null){server.kill("SIGTERM");await once(server,"exit");}await rm(dir,{recursive:true,force:true});}
