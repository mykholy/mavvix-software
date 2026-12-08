import {spawn,spawnSync} from "node:child_process";
import {once} from "node:events";
import {setTimeout as sleep} from "node:timers/promises";
import assert from "node:assert/strict";
const base="http://127.0.0.1:4182";
const env={...process.env,NODE_ENV:"production",NEXT_PUBLIC_SITE_URL:base,LEADS_STORAGE:"remote_api",LEADS_INTAKE_ENABLED:"false",MAVVIX_CONTROL_TOKEN:"",MAVVIX_CONTROL_URL:"",LEADS_NOTIFY_RESEND_KEY:"",LEADS_SESSION_SECRET:"",LEADS_ADMIN_PASSWORD_HASH:""};
const cli=spawnSync(process.execPath,["scripts/check-lead-storage.mjs"],{env,encoding:"utf8"});
assert.equal(cli.status,1);assert.match(cli.stderr,/Intake is disabled/);
const incomplete=spawnSync(process.execPath,["scripts/check-lead-storage.mjs"],{env:{...env,LEADS_INTAKE_ENABLED:"true"},encoding:"utf8"});
assert.equal(incomplete.status,1);assert.match(incomplete.stderr,/Central CRM configuration incomplete/);
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port","4182"],{env,stdio:"inherit"});
try{
 let ready=false;
 for(let i=0;i<60;i++){try{if((await fetch(base+"/admin/login")).ok){ready=true;break;}}catch{}await sleep(500);}
 assert.ok(ready,"Local fixture not ready");
 const login=await fetch(base+"/admin/login");
 const html=await login.text();assert.match(html,/data-crm-provider="remote_api"/);assert.match(html,/href="https:\/\/dash\.mavvix\.com\/admin"/);assert.doesNotMatch(html,/id="admin-password"/);
 for(const route of ["/admin/leads","/admin/dashboard"]){const res=await fetch(base+route,{redirect:"manual"});assert.ok([307,308].includes(res.status));assert.match(res.headers.get("location"),/\/admin\/login$/);}
 assert.equal((await (await fetch(base+"/api/leads")).json()).enabled,false);
 console.log("PASS central CRM handoff, local admin guard, disabled intake and read-only CLI diagnostics");
}finally{if(server.exitCode===null){server.kill("SIGTERM");await once(server,"exit");}}
