import assert from "node:assert/strict";
import {spawn,spawnSync} from "node:child_process";
import {randomBytes,randomUUID,createHash} from "node:crypto";
import {mkdtempSync,rmSync,writeFileSync,existsSync} from "node:fs";
import {tmpdir} from "node:os";
import {join,resolve} from "node:path";
import {setTimeout as sleep} from "node:timers/promises";
import {once} from "node:events";
import {createServer} from "node:http";

assert.ok(process.env.MAVVIX_BACKEND_CHECKOUT,"Explicit local Laravel checkout required");
const backend=resolve(process.env.MAVVIX_BACKEND_CHECKOUT);
assert.ok(existsSync(join(backend,"vendor/autoload.php")),"Install locked backend dependencies first");
assert.ok(!existsSync(join(backend,".env")),"Use a disposable checkout without .env");
assert.ok(!existsSync(join(backend,"bootstrap/cache/config.php")),"Remove cached configuration in disposable checkout");
const dir=mkdtempSync(join(tmpdir(),"mavvix-central-fixture-"));
const db=join(dir,"crm.sqlite");writeFileSync(db,"");
const web="http://127.0.0.1:4185",api="http://127.0.0.1:4186";
const ingest=randomBytes(32).toString("hex"),manage=randomBytes(32).toString("hex");
const hash=v=>createHash("sha256").update(v).digest("hex");
const phpEnv={...process.env,APP_ENV:"testing",APP_DEBUG:"false",APP_CONFIG_CACHE:join(dir,"config.php"),APP_KEY:"base64:"+randomBytes(32).toString("base64"),APP_URL:api,DB_CONNECTION:"sqlite",DB_DATABASE:db,DB_URL:"",SESSION_DRIVER:"array",CACHE_STORE:"array",QUEUE_CONNECTION:"sync",MAVVIX_INGEST_TOKEN_SHA256:hash(ingest),MAVVIX_MANAGEMENT_TOKEN_SHA256:hash(manage),MAVVIX_SITE_ORIGIN:web};
const children=[];
function start(command,args,options){const child=spawn(command,args,{...options,stdio:["ignore","ignore","ignore"]});children.push(child);return child;}
async function stop(child){if(child.exitCode!==null||child.signalCode!==null)return;const exited=once(child,"exit");child.kill("SIGTERM");await exited;}
async function ready(url){for(let i=0;i<80;i++){try{const r=await fetch(url,{signal:AbortSignal.timeout(1500)});if(r.ok)return await r.json();}catch{}await sleep(500);}throw Error("Local fixture did not become ready");}
function bootBackend(){return start("php",["artisan","serve","--host=127.0.0.1","--port=4186","--no-reload"],{cwd:backend,env:phpEnv});}
async function management(path,method="GET",data,token=manage){return fetch(api+"/api/v1/"+path,{method,headers:{Authorization:"Bearer "+token,Accept:"application/json","Content-Type":"application/json"},...(data?{body:JSON.stringify(data)}:{})});}
const notificationKey="re_"+randomBytes(24).toString("hex"), notifications=[];
const notificationSink=createServer(async(req,res)=>{
 try {
  assert.equal(req.method,"POST");assert.equal(req.url,"/emails");
  assert.equal(req.headers.authorization,"Bearer "+notificationKey);
  let raw="";for await(const part of req){raw+=part;assert.ok(raw.length<16000);}
  const body=JSON.parse(raw);
  assert.deepEqual(body.to,["sales@example.test"]);
  assert.equal(body.from,"alerts@example.test");
  assert.match(body.text,/https:\/\/dash\.mavvix\.com\/admin/);
  assert.doesNotMatch(body.text,/Synthetic isolated integration test|0000000000|agency@example\.test/);
  notifications.push(body);
  res.writeHead(body.text.includes("Fixture fifth")?503:200,{"Content-Type":"application/json"});
  res.end(JSON.stringify({id:"local-notification"}));
 }catch{res.writeHead(400);res.end();}
});
let cookie="";
async function send(payload,key=randomUUID(),origin=web){return fetch(web+"/api/leads",{method:"POST",headers:{Origin:origin,"Content-Type":"application/json","Idempotency-Key":key,...(cookie?{Cookie:cookie}:{})},body:JSON.stringify(payload)});}
try{
 notificationSink.listen(4188,"127.0.0.1");await once(notificationSink,"listening");
 const verify=spawnSync("php",["-r",String.raw`require 'vendor/autoload.php'; $app=require 'bootstrap/app.php'; $app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap(); if (!$app->environment('testing') || config('database.default') !== 'sqlite' || config('database.connections.sqlite.database') !== getenv('DB_DATABASE') || config('database.connections.sqlite.url')) exit(1);`],{cwd:backend,env:phpEnv,encoding:"utf8"});
 assert.equal(verify.status,0,"Refusing to migrate: isolated database configuration not verified");
 const migration=spawnSync("php",["artisan","migrate","--force"],{cwd:backend,env:phpEnv,encoding:"utf8"});assert.equal(migration.status,0,"Isolated migration failed");
 let php=bootBackend();assert.equal((await ready(api+"/api/v1/health")).ok,true);
 start(process.execPath,["--import",resolve("tests/fixtures/central-crm-loopback.mjs"),"node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port","4185"],{env:{...process.env,NODE_ENV:"production",NEXT_PUBLIC_SITE_URL:web,LEADS_STORAGE:"remote_api",LEADS_INTAKE_ENABLED:"true",MAVVIX_CONTROL_URL:"https://dash.mavvix.com",MAVVIX_CONTROL_TOKEN:ingest,LEADS_SESSION_SECRET:randomBytes(32).toString("hex"),LEADS_TRUSTED_IP_HEADER:"",LEADS_NOTIFY_RESEND_KEY:notificationKey,LEADS_NOTIFY_TO:"sales@example.test",LEADS_NOTIFY_FROM:"alerts@example.test",MAVVIX_NOTIFICATION_FIXTURE:"isolated-sink",MAVVIX_CRM_FIXTURE:"isolated-loopback"}});
 assert.equal((await ready(web+"/api/leads")).enabled,true);
 const initial=await fetch(web+"/api/leads");const issued=initial.headers.get("set-cookie");assert.ok(issued?.includes("HttpOnly")&&issued.includes("Secure")&&issued.includes("SameSite=Lax"));cookie=issued.split(";")[0];
 assert.equal((await fetch(web+"/api/leads",{headers:{Cookie:cookie}})).headers.get("set-cookie"),null);
 const contact={locale:"ar",name:"Fixture customer",phone:"0000000000",requestedService:"Website",description:"Synthetic isolated integration test",email:"",businessType:"",budget:"",startTime:""};
 const key=randomUUID();let r=await send(contact,key);assert.equal(r.status,201);const receipt=(await r.json()).requestId;assert.match(receipt,/^MV-/);
 r=await send(contact,key);assert.equal(r.status,200);assert.equal((await r.json()).requestId,receipt);
 assert.equal((await send({...contact,name:"Changed fixture"},key)).status,409);
 assert.equal((await send(contact,randomUUID(),"https://invalid.example")).status,403);
 const campaign={...contact,name:"Fixture campaign",businessType:"Services",budget:"10000",startTime:"This week",growthContext:{kind:"campaign",sector:"home-care",company:"Fixture company",role:"owner"}};
 assert.equal((await send(campaign)).status,201);
 const referral={...contact,locale:"en",name:"Fixture referral",requestedService:"Referral partner application",growthContext:{kind:"referral",region:"Fixture region",experience:"Sales",role:"Referral",network:"Fixture business network",consent:true}};
 assert.equal((await send(referral)).status,201);
 const agency={locale:"en",name:"Fixture agency",agency:"Fixture agency",email:"agency@example.test",website:"",need:"Backend",model:"White label",timeline:"This month",brief:"Synthetic agency cooperation fixture only",preferredChannel:"email"};
 assert.equal((await send(agency)).status,201);
 assert.equal(notifications.length,4,"Exactly one notification per accepted initial lead, not duplicate/conflict/origin rejection");
 assert.ok(notifications.some(x=>x.text.includes(receipt)));
 assert.ok(notifications.some(x=>x.subject.includes("مسوق بالعمولة")));
 assert.ok(notifications.some(x=>x.subject.includes("شراكة")));
 assert.equal((await management("leads","GET",null,ingest)).status,401);
 r=await management("dashboard/overview");assert.equal(r.status,200);assert.deepEqual((await r.json()).byKind,{customer:2,referral:1,agency:1});
 r=await management("leads/"+receipt+"/status","PATCH",{status:"qualified"});assert.equal(r.status,200);
 await stop(php);php=bootBackend();await ready(api+"/api/v1/health");
 r=await management("leads/"+receipt);assert.equal(r.status,200);const saved=await r.json();assert.equal(saved.lead.status,"qualified");assert.equal(saved.lead.data.name,contact.name);assert.ok(saved.activities.some(x=>x.action==="status_changed"));
 r=await management("leads?kind=referral");assert.equal(r.status,200);assert.equal((await r.json()).total,1);
 assert.equal((await send({...contact,name:"Fixture fifth"})).status,201);
 assert.equal((await send({...contact,name:"Fixture blocked"})).status,429);
 const fresh=await fetch(web+"/api/leads");const second=fresh.headers.get("set-cookie").split(";")[0];assert.notEqual(second,cookie);cookie=second;
 assert.equal((await send({...contact,name:"Fixture second visitor"})).status,201);
 assert.equal(notifications.length,6,"No notification for rate-limited request; provider rejection must not change accepted receipt");
 assert.ok(notifications.some(x=>x.text.includes("Fixture fifth")));
 console.log("PASS actual intake notification transport to isolated HTTP sink: one attempt per accepted lead, no duplicate, minimized payload, failure does not change receipt");
 console.log("PASS remote signed visitor isolation: first visitor rate limit and independent second visitor");
 console.log("PASS real Next API to Laravel API, 4 initial persisted leads plus rate-limit fixtures, dedupe/conflict, origin protection, segmentation, token separation and restart persistence (SQLite fixture; local notification sink, real email delivery excluded)");
}finally{for(const child of children.reverse())await stop(child);if(notificationSink.listening){notificationSink.closeAllConnections();await new Promise(resolve=>notificationSink.close(resolve));}rmSync(dir,{recursive:true,force:true});}
