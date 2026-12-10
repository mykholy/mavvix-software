import test from "node:test";
import assert from "node:assert/strict";
import {randomUUID,randomBytes} from "node:crypto";
import { controlApiConfigured, controlApiOrigin, controlApiHealth, submitControlLead } from "../src/lib/leads/control-api.mjs";

const vars = ["MAVVIX_CONTROL_URL", "MAVVIX_CONTROL_TOKEN", "LEADS_STORAGE", "LEADS_INTAKE_ENABLED", "LEADS_SESSION_SECRET"];

async function withConfig(fn) {
  const backup = Object.fromEntries(vars.map(key => [key, process.env[key]]));
  const originalFetch = globalThis.fetch;
  try {
    process.env.MAVVIX_CONTROL_URL = "https://dash.mavvix.com/";
    process.env.MAVVIX_CONTROL_TOKEN = randomBytes(32).toString("hex");
    process.env.LEADS_SESSION_SECRET = randomBytes(32).toString("hex");
    process.env.LEADS_STORAGE = "remote_api";
    process.env.LEADS_INTAKE_ENABLED = "true";
    await fn();
  } finally {
    globalThis.fetch = originalFetch;
    for (const key of vars) {
      if (backup[key] === undefined) delete process.env[key];
      else process.env[key] = backup[key];
    }
  }
}

test("remote provider requires valid server token and pinned HTTPS dashboard origin", async () => withConfig(async () => {
  assert.equal(controlApiConfigured(), true);
  const signingSecret=process.env.LEADS_SESSION_SECRET;
  delete process.env.LEADS_SESSION_SECRET;
  assert.equal(controlApiConfigured(),false);
  process.env.LEADS_SESSION_SECRET=signingSecret;
  for (const invalid of [
    "http://dash.mavvix.com/", "https://evil.example/", "https://dash.mavvix.com.evil.example/",
    "https://dash.mavvix.com:444/", "https://dash.mavvix.com/other",
    "https://user:pass@dash.mavvix.com/", "https://dash.mavvix.com/?q=1",
  ]) {
    process.env.MAVVIX_CONTROL_URL = invalid;
    assert.equal(controlApiOrigin(), null, invalid);
  }
}));

test("health performs a server-side ready check and fails closed", async () => withConfig(async () => {
  let calls = 0;
  globalThis.fetch = async (url, init) => {
    calls++;
    assert.equal(String(url), "https://dash.mavvix.com/api/v1/health");
    assert.equal(init.cache, "no-store");
    return Response.json({ok: true});
  };
  assert.equal(await controlApiHealth(), true);
  assert.equal(calls, 1);
  globalThis.fetch = async () => { throw new Error("offline"); };
  assert.equal(await controlApiHealth(), false);
}));

test("accepted lead has durable receipt, server auth and idempotency header", async () => withConfig(async () => {
  const record = {request_key:randomUUID(),lead_type:"contact",data:{name:"Synthetic Fixture"}};
  const actor = "a".repeat(64);
  globalThis.fetch = async (url, init) => {
    assert.equal(String(url), "https://dash.mavvix.com/api/v1/leads");
    assert.equal(init.headers["Authorization"], "Bearer " + process.env.MAVVIX_CONTROL_TOKEN);
    assert.equal(init.headers["Idempotency-Key"], record.request_key);
    assert.equal(init.headers["X-Mavvix-Actor"], actor);
    assert.deepEqual(JSON.parse(init.body), {type:"contact",data:record.data});
    return Response.json({ok:true,requestId:"MV-"+randomUUID(),duplicate:false},{status:201});
  };
  const result = await submitControlLead(record,actor);
  assert.equal(result.ok,true);
  assert.equal(result.duplicate,false);
  assert.equal(result.status,201);
}));

test("bad backend receipt is rejected", async () => withConfig(async () => {
  globalThis.fetch = async () => Response.json({ok:true,requestId:"not-a-valid-lead"});
  await assert.rejects(submitControlLead({request_key:"x",lead_type:"contact",data:{}}, "a".repeat(64)));
}));

test("upstream 409 and 429 are passed through without pretending that a lead was saved", async () => withConfig(async () => {
  for (const code of [409,429]) {
    globalThis.fetch = async () => Response.json({ok:false},{status:code});
    const result = await submitControlLead({request_key:"x",lead_type:"contact",data:{}}, "a".repeat(64));
    assert.deepEqual(result,{ok:false,status:code});
  }
}));
