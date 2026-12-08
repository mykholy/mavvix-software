import { test } from "node:test";
import assert from "node:assert/strict";
import { notificationsConfigured, notifyNewLead } from "../src/lib/leads/notifications.mjs";

test("notifications are off by default, do not require credentials", async () => {
 const keys=["LEADS_NOTIFY_RESEND_KEY","LEADS_NOTIFY_TO","LEADS_NOTIFY_FROM"];
 const prev=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
 try {
  keys.forEach(k=>delete process.env[k]);
  assert.equal(notificationsConfigured(),false);
  assert.deepEqual(await notifyNewLead({data:{name:"Local"},id:"MV-test"}),{status:"not_configured"});
 } finally { for (const k of keys) { if (prev[k]===undefined) delete process.env[k]; else process.env[k]=prev[k]; } }
});
test("new lead notifies a verified destination, does not leak project description", async () => {
 const keys=["LEADS_NOTIFY_RESEND_KEY","LEADS_NOTIFY_TO","LEADS_NOTIFY_FROM"];
 const prev=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
 const oldFetch=global.fetch;let seen=0;
 try {
  process.env.LEADS_NOTIFY_RESEND_KEY="re_test-only";
  process.env.LEADS_NOTIFY_TO="sales@example.test";
  process.env.LEADS_NOTIFY_FROM="alerts@example.test";
  global.fetch=async (url,opts)=>{
   seen++; assert.equal(String(url),"https://api.resend.com/emails");
   assert.equal(opts.headers.Authorization,"Bearer re_test-only");
   const body=JSON.parse(opts.body);
   assert.deepEqual(body.to,["sales@example.test"]);
   assert.match(body.text,/MV-testing/);
   assert.doesNotMatch(body.text,/CREDIT-CARD-PRIVATE-PAYLOAD/);
   return Response.json({id:"fixture"},{status:200});
  };
  assert.equal(notificationsConfigured(),true);
  const res=await notifyNewLead({id:"MV-testing",lead_type:"contact",data:{name:"Customer",requestedService:"WhatsApp",description:"CREDIT-CARD-PRIVATE-PAYLOAD"}});
  assert.deepEqual(res,{status:"sent"});assert.equal(seen,1);
 } finally {
  global.fetch=oldFetch;
  for (const k of keys) { if (prev[k]===undefined) delete process.env[k]; else process.env[k]=prev[k]; }
 }
});

test("remote notification links to central CRM, never local admin", async () => {
 const keys=["LEADS_STORAGE","LEADS_NOTIFY_RESEND_KEY","LEADS_NOTIFY_TO","LEADS_NOTIFY_FROM"];
 const prev=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
 const oldFetch=global.fetch;
 try {
  Object.assign(process.env,{LEADS_STORAGE:"remote_api",LEADS_NOTIFY_RESEND_KEY:"re_fixture",LEADS_NOTIFY_TO:"sales@example.test",LEADS_NOTIFY_FROM:"alerts@example.test"});
  global.fetch=async (_url,opts)=>{
   const body=JSON.parse(opts.body);
   assert.match(body.text,/https:\/\/dash\.mavvix\.com\/admin/);
   assert.doesNotMatch(body.text,/https:\/\/mavvix\.com\/admin\/leads/);
   return Response.json({id:"fixture"});
  };
  assert.deepEqual(await notifyNewLead({id:"MV-fixture",data:{name:"Fixture"}}),{status:"sent"});
 }finally{global.fetch=oldFetch;for(const k of keys){if(prev[k]===undefined)delete process.env[k];else process.env[k]=prev[k];}}
});
