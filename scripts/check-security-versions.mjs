/**
 * Build-time guard against shipping the known vulnerable October 2026
 * Next.js and Sharp versions. Runs against INSTALLED packages, not an
 * eventually-stale source lockfile.
 *
 * This is a targeted guard. It does not replace npm audit / SBOM scanning.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root=process.cwd();
const packages=[
  ["next","15.5.29"],
  ["sharp","0.35.5"],
  ["zod","4.6.6"],
  ["postcss","8.5.31"],
  ["nanoid","3.3.20"],
  ["source-map-js","1.2.2"],
];
if (existsSync(join(root,"node_modules","eslint-config-next","package.json")))
  packages.push(["eslint-config-next","15.5.29"]);

let failures=0;
for (const [name,want] of packages){
  const manifest=join(root,"node_modules",...name.split("/"),"package.json");
  try{
    const got=JSON.parse(readFileSync(manifest,"utf8")).version;
    if(got!==want){console.error("FAIL "+name+": installed "+got+", expected "+want);failures++;}
    else console.log("PASS "+name+"@"+got);
  }catch(error){
    console.error("FAIL "+name+": cannot read installed package: "+String(error));
    failures++;
  }
}
const nestedSharp=join(root,"node_modules","next","node_modules","sharp","package.json");
if (existsSync(nestedSharp)){
  try{
    const version=JSON.parse(readFileSync(nestedSharp,"utf8")).version;
    if(version!=="0.35.5"){
      console.error("FAIL Next.js resolves nested sharp@"+version+" rather than patched 0.35.5");
      failures++;
    }
  }catch(error){console.error("FAIL cannot inspect nested sharp: "+String(error));failures++;}
}
const nestedPostcss=join(root,"node_modules","next","node_modules","postcss","package.json");
if(existsSync(nestedPostcss)){
  try{
    const version=JSON.parse(readFileSync(nestedPostcss,"utf8")).version;
    if(version!=="8.5.31"){
      console.error("FAIL Next.js resolves vulnerable or unreviewed nested postcss@"+version);
      failures++;
    }
  }catch(error){console.error("FAIL cannot inspect nested postcss: "+String(error));failures++;}
}
if(failures)process.exitCode=1;
else console.log("PASS targeted production dependency security versions; run npm audit for full advisory coverage");
