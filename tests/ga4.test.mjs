import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import { ga4Configured, getGa4Report } from "../src/lib/ga4.mjs";

test("GA4 reporting hides unconfigured state and reads only aggregate data", async () => {
  const names = ["GA4_PROPERTY_ID","GA4_CLIENT_EMAIL","GA4_PRIVATE_KEY","GA4_PRIVATE_KEY_BASE64"];
  const original = Object.fromEntries(names.map((name)=>[name,process.env[name]]));
  const originalFetch = global.fetch;
  try {
    for (const name of names) delete process.env[name];
    assert.equal(ga4Configured(), false);
    assert.deepEqual(await getGa4Report(30), { status:"not_configured", data:null });
    const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048, privateKeyEncoding:{ type:"pkcs8", format:"pem" }, publicKeyEncoding:{ type:"spki", format:"pem" } });
    process.env.GA4_PROPERTY_ID = "12345678";
    process.env.GA4_CLIENT_EMAIL = "analytics-test@example.test";
    process.env.GA4_PRIVATE_KEY_BASE64 = Buffer.from(privateKey).toString("base64");
    assert.equal(ga4Configured(),true);
    const calls = [];
    const row = (dims,nums) => ({
      dimensionValues: dims.map(value=>({value:String(value)})),
      metricValues: nums.map(value=>({value:String(value)}))
    });
    global.fetch = async (url, options) => {
      calls.push(String(url));
      if (String(url).includes("oauth2.googleapis.com")) {
        assert.match(String(options.body),/grant_type/);
        return new Response(JSON.stringify({access_token:"fake-short-lived-token",expires_in:3600}),{status:200});
      }
      assert.equal(options.headers.Authorization,"Bearer fake-short-lived-token");
      if (String(url).includes("runRealtimeReport")) return Response.json({rows:[row([],[5])]});
      const {requests} = JSON.parse(options.body);
      assert.ok(requests.length<=5);
      const reports = requests.map((req)=>{
        const first = req.dimensions?.[0]?.name || "";
        if (!first) return {rows:[row([],[14,10,22,45,0.67,155])]};
        if (first==="date") return {rows:[row(["20261024"],[14,22,45])]};
        if (first==="pagePath") return {rows:[row(["/ar"],[12,7,130])]};
        if (first==="sessionDefaultChannelGroup") return {rows:[row(["Organic Search"],[16])]};
        if (first==="deviceCategory") return {rows:[row(["mobile"],[10])]};
        if (first==="country") return {rows:[row(["Egypt"],[9])]};
        if (first==="eventName") return {rows:[row(["lead_submit_success"],[3])]};
        throw new Error("Unexpected dimensions "+first);
      });
      return Response.json({reports});
    };
    const actual = await getGa4Report(7);
    assert.equal(actual.status,"ready");
    assert.equal(actual.data.summary.activeUsers,14);
    assert.equal(actual.data.summary.sessions,22);
    assert.equal(actual.data.pages[0].engagementSecondsPerView,130/12);
    assert.equal(actual.data.realtimeUsers,5);
    assert.equal(actual.data.events[0].count,3);
    assert.equal(actual.data.channels[0].name,"Organic Search");
    assert.equal(calls.filter((url)=>url.includes("batchRunReports")).length,2);
    const cached = await getGa4Report(7);
    assert.deepEqual(cached,actual);
    assert.equal(calls.length,4);
  } finally {
    global.fetch = originalFetch;
    for (const name of names) {
      if (original[name] === undefined) delete process.env[name];
      else process.env[name] = original[name];
    }
  }
});

test("no secret GA key is required when disconnected", async () => {
  const original = process.env.GA4_PROPERTY_ID;
  delete process.env.GA4_PROPERTY_ID;
  try { assert.equal((await getGa4Report(90)).status,"not_configured"); }
  finally { if (original === undefined) delete process.env.GA4_PROPERTY_ID; else process.env.GA4_PROPERTY_ID=original; }
});
