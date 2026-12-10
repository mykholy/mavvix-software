// Test-only transport adapter. Never import from application code.
if (process.env.MAVVIX_CRM_FIXTURE !== "isolated-loopback") throw new Error("Fixture opt-in required");
const originalFetch=globalThis.fetch.bind(globalThis);
const allowed=new Set(["http://127.0.0.1:4185","http://127.0.0.1:4186"]);
globalThis.fetch=async function(input,init){
 const url=new URL(input instanceof Request?input.url:String(input));
 if(url.origin==="https://dash.mavvix.com"&&["/api/v1/health","/api/v1/leads"].includes(url.pathname)&&!url.search&&!url.hash){
  const method=String(init?.method??(input instanceof Request?input.method:"GET")).toUpperCase();
  if((url.pathname.endsWith("/health")&&method!=="GET")||(url.pathname.endsWith("/leads")&&method!=="POST"))throw new Error("Unexpected fixture method");
  const target=new URL(url.pathname,"http://127.0.0.1:4186");
  return originalFetch(target,{...init,redirect:"error"});
 }
 if(process.env.MAVVIX_NOTIFICATION_FIXTURE==="isolated-sink"&&url.href==="https://api.resend.com/emails"&&init?.method==="POST"){
  return originalFetch("http://127.0.0.1:4188/emails",{...init,redirect:"error"});
 }
 if(allowed.has(url.origin))return originalFetch(input,{...init,redirect:"error"});
 throw new Error("External fetch blocked by isolated CRM fixture");
};
