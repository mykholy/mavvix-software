import test from "node:test";
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {once} from "node:events";
test("fixture adapter forwards only allowed CRM requests to loopback",async()=>{
 const original=globalThis.fetch,previous=process.env.MAVVIX_CRM_FIXTURE;
 let calls=0;
 const server=createServer((req,res)=>{calls++;res.setHeader("Content-Type","application/json");res.end(JSON.stringify({path:req.url,method:req.method,auth:req.headers.authorization??null}));});
 server.listen(4186,"127.0.0.1");await once(server,"listening");
 try{
  process.env.MAVVIX_CRM_FIXTURE="isolated-loopback";
  await import("./fixtures/central-crm-loopback.mjs");
  const health=await (await fetch("https://dash.mavvix.com/api/v1/health")).json();
  assert.deepEqual(health,{path:"/api/v1/health",method:"GET",auth:null});
  const receipt=await (await fetch("https://dash.mavvix.com/api/v1/leads",{method:"POST",headers:{Authorization:"Bearer fixture-only"}})).json();
  assert.equal(receipt.auth,"Bearer fixture-only");assert.equal(receipt.method,"POST");
  await assert.rejects(fetch("https://dash.mavvix.com/api/v1/leads"));
  await assert.rejects(fetch("https://dash.mavvix.com/api/v1/health?secret=fixture"));
  await assert.rejects(fetch("https://example.invalid/"));
  assert.equal(calls,2);
 }finally{globalThis.fetch=original;if(previous===undefined)delete process.env.MAVVIX_CRM_FIXTURE;else process.env.MAVVIX_CRM_FIXTURE=previous;server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
});
