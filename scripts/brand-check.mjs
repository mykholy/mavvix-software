import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const failures = [];
function source(path) { return readFileSync(join(root,path),"utf8"); }
function checkPng(path,width,height) {
  const full=join(root,path);
  if(!existsSync(full)){failures.push("Missing "+path);return;}
  const b=readFileSync(full);
  if(b.subarray(0,8).toString("hex")!=="89504e470d0a1a0a"){failures.push("Not PNG "+path);return;}
  const w=b.readUInt32BE(16),h=b.readUInt32BE(20);
  if(w!==width||h!==height) failures.push(path+" unexpected dimensions "+w+"x"+h);
}
function checkText(path,required,disallowed=[]) {
  const s=source(path);
  for(const entry of required)if(!s.includes(entry))failures.push(path+" missing "+entry);
  for(const entry of disallowed)if(s.includes(entry))failures.push(path+" unexpected "+entry);
}
checkPng("public/brand/logo-light.png",260,64);
checkPng("public/brand/logo-dark.png",260,64);
checkPng("public/brand/icon-192.png",192,192);
checkPng("src/app/icon.png",192,192);
checkPng("src/app/apple-icon.png",192,192);
for(const path of ["src/app/favicon.ico","public/favicon.ico"]) {
  const f=join(root,path);
  if(!existsSync(f) || readFileSync(f).subarray(0,6).toString("hex")!=="000001000100")failures.push("Missing or invalid ICO "+path);
}
checkText("src/components/SiteHeader.tsx",["/brand/logo-light.png","/brand/logo-dark.png"],["/brand-mark.svg"]);
checkText("src/components/Footer.tsx",["/brand/logo-dark.png"],["/brand-mark.svg"]);
checkText("src/app/globals.css",[".brand-logo-light",".brand-logo-dark",'html[data-theme="dark"]']);
checkText("src/app/manifest.ts",["/brand/icon-192.png"],["/brand-mark.svg"]);
checkText("src/lib/site.ts",['logoPath: "/brand/icon-192.png"'],["logoPath: \"/brand-mark.svg\""]);
checkText("src/app/opengraph-image.tsx",["logo-dark.png","ImageResponse"]);
checkText("src/components/ContactForm.tsx",["text-[var(--foreground)]","brand-button-outline"]);
if(failures.length){
  for(const e of failures) console.error("FAIL",e);
  process.exitCode=1;
} else console.log("PASS brand identities, favicon, manifest, theme switch, OG and contrast markers");
