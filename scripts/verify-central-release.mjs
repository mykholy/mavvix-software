import {pathToFileURL} from "node:url";

const expectedSha=/^[a-f0-9]{40}$/;
const endpoints=[
 {id:"website-release",url:"https://mavvix.com/release.json",validate:(data,expected)=>expectedSha.test(data?.commit??"")&&(!expected||data.commit===expected)&&typeof data.builtAt==="string"&&Number.isFinite(Date.parse(data.builtAt))},
 {id:"website-intake",url:"https://mavvix.com/api/leads",validate:data=>data?.enabled===true},
 {id:"central-crm",url:"https://dash.mavvix.com/api/v1/health",validate:data=>data?.ok===true&&data?.service==="mavvix-backend"},
];
export async function verifyCentralRelease({expected,fetcher=globalThis.fetch}={}){
 if(expected&&!expectedSha.test(expected))throw new Error("Expected commit must be a full lowercase Git SHA");
 return Promise.all(endpoints.map(async ({id,url,validate})=>{
  try{
   const response=await fetcher(url,{method:"GET",redirect:"manual",cache:"no-store",headers:{Accept:"application/json"},signal:AbortSignal.timeout(15000)});
   if([401,403].includes(response.status))return {id,status:"access-denied",http:response.status};
   if(response.status>=300&&response.status<400)return {id,status:"redirect-not-followed",http:response.status};
   if(response.status!==200)return {id,status:"http-error",http:response.status};
   if(!(response.headers.get("content-type")??"").toLowerCase().includes("application/json"))return {id,status:"unexpected-content",http:200};
   let data;
   try{data=await response.json();}catch{return {id,status:"invalid-json",http:200};}
   return {id,status:validate(data,expected)?"pass":"contract-mismatch",http:200};
  }catch{return {id,status:"network-unavailable"};}
 }));
}
export function releaseExitCode(results){
 return results.some(x=>x.status==="access-denied")?3:results.every(x=>x.status==="pass")?0:1;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  const results=await verifyCentralRelease({expected:process.env.EXPECTED_COMMIT});
  for(const row of results)console.log(JSON.stringify(row));
  process.exitCode=releaseExitCode(results);
  console.log("Read-only public diagnostics; no authenticated persistence, active provider, notification delivery, backend commit or deployment approval proven.");
 }catch{console.error("Invalid release configuration. No secret or response body printed.");process.exitCode=1;}
}
