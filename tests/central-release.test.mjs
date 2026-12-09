import test from "node:test";
import assert from "node:assert/strict";
import {verifyCentralRelease,releaseExitCode} from "../scripts/verify-central-release.mjs";
const sha="a".repeat(40),json=data=>Response.json(data);
test("read-only independent release, intake and CRM contracts",async()=>{
 const calls=[];
 const results=await verifyCentralRelease({expected:sha,fetcher:async(url,opts)=>{
  calls.push({url,method:opts.method,redirect:opts.redirect,authorization:opts.headers.Authorization});
  if(url.endsWith("release.json"))return json({commit:sha,builtAt:"2026-12-09T00:00:00Z"});
  return json(url.endsWith("/health")?{ok:true,service:"mavvix-backend"}:{enabled:true});
 }});
 assert.equal(releaseExitCode(results),0);
 assert.equal(calls.length,3);
 assert.ok(calls.every(c=>c.method==="GET"&&c.redirect==="manual"&&c.authorization===undefined));
});
test("a denied origin does not prevent independent checks and no body is leaked",async()=>{
 const results=await verifyCentralRelease({fetcher:async url=>url.endsWith("release.json")?new Response("fixture-only-body",{status:403}):url.endsWith("/health")?json({ok:false}):json({enabled:true})});
 assert.deepEqual(results.map(r=>r.status),["access-denied","pass","contract-mismatch"]);
 assert.equal(releaseExitCode(results),3);
 assert.doesNotMatch(JSON.stringify(results),/fixture-only-body/);
});
test("redirects, non-JSON, network errors and wrong commits fail closed",async()=>{
 const results=await verifyCentralRelease({fetcher:async url=>{
  if(url.endsWith("release.json"))return new Response("",{status:302,headers:{Location:"https://example.invalid"}});
  if(url.endsWith("/health"))throw new Error("fixture network error");
  return new Response("<html>challenge</html>",{headers:{"Content-Type":"text/html"}});
 }});
 assert.deepEqual(results.map(r=>r.status),["redirect-not-followed","unexpected-content","network-unavailable"]);
 assert.equal(releaseExitCode(results),1);
 const wrong=await verifyCentralRelease({expected:sha,fetcher:async()=>json({commit:"b".repeat(40),builtAt:"2026-12-09T00:00:00Z"})});
 assert.equal(wrong[0].status,"contract-mismatch");
 await assert.rejects(verifyCentralRelease({expected:"bad",fetcher:()=>{throw Error("must not fetch");}}));
});
