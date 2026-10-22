/** Install 23 Mavvix sample WebP visuals from verified Git-tracked binary chunks. */
import {createHash} from "node:crypto";
import {existsSync,mkdirSync,readFileSync,writeFileSync} from "node:fs";
import {dirname,join,resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {inflateRawSync} from "node:zlib";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const dir=join(root,"assets","mavvix-image-archive");
const files=Array.from({length:19},(_,i)=>join(dir,"part-"+String(i).padStart(2,"0")+".bin"));
for(const p of files)if(!existsSync(p))throw new Error("Missing archive part: "+p);
const zip=Buffer.concat(files.map(p=>readFileSync(p)));
let end=-1;
for(let p=zip.length-22;p>=Math.max(0,zip.length-65557);p--)if(zip.readUInt32LE(p)===0x06054b50){end=p;break;}
if(end<0)throw new Error("Invalid Mavvix ZIP central directory");
const entries=zip.readUInt16LE(end+10);let offset=zip.readUInt32LE(end+16);
const images=new Map();let integrity=null;
for(let i=0;i<entries;i++){
 if(zip.readUInt32LE(offset)!==0x02014b50)throw new Error("Invalid central directory");
 const method=zip.readUInt16LE(offset+10);
 const packedSize=zip.readUInt32LE(offset+20),size=zip.readUInt32LE(offset+24);
 const filenameLength=zip.readUInt16LE(offset+28),extraLength=zip.readUInt16LE(offset+30),commentLength=zip.readUInt16LE(offset+32);
 const local=zip.readUInt32LE(offset+42);
 const name=zip.subarray(offset+46,offset+46+filenameLength).toString("utf8");
 offset+=46+filenameLength+extraLength+commentLength;
 if(name!=="ASSET_INTEGRITY.json"&&!/^public\/images\/mavvix\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(name))continue;
 if(zip.readUInt32LE(local)!==0x04034b50)throw new Error("Invalid local ZIP header");
 const start=local+30+zip.readUInt16LE(local+26)+zip.readUInt16LE(local+28);
 const packed=zip.subarray(start,start+packedSize);
 const data=method===8?inflateRawSync(packed):method===0?packed:null;
 if(!data||data.length!==size)throw new Error("Invalid ZIP member size "+name);
 if(name==="ASSET_INTEGRITY.json")integrity=JSON.parse(data.toString("utf8"));else images.set(name,data);
}
if(!integrity||images.size!==23||Object.keys(integrity).length!==23)throw new Error("Expected 23 assets and SHA256 manifest");
let written=0;
for(const [name,data] of images){
 const spec=integrity[name],sum=createHash("sha256").update(data).digest("hex");
 if(!spec||spec.sha256!==sum||spec.bytes!==data.length)throw new Error("SHA256 mismatch "+name);
 if(data.toString("ascii",0,4)!=="RIFF"||data.toString("ascii",8,12)!=="WEBP")throw new Error("Not WebP "+name);
 if(process.argv.includes("--check"))continue;
 const dest=join(root,name);mkdirSync(dirname(dest),{recursive:true});
 if(!existsSync(dest)||createHash("sha256").update(readFileSync(dest)).digest("hex")!==sum){
   writeFileSync(dest,data);written++;
 }
}
console.log("PASS Mavvix: "+images.size+" SHA256-verified WebP files, "+written+" restored");
