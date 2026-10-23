/**
 * Embeds a non-sensitive build marker in the deployed static public directory.
 * Compare /release.json on the live origin with the expected GitHub SHA.
 * Never publish environment variables, tokens or deployment secrets.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root=process.cwd();
function currentCommit() {
  try {
    const git = execFileSync("git", ["rev-parse", "--verify", "HEAD"], {cwd:root, encoding:"utf8", stdio:["ignore","pipe","ignore"]}).trim();
    if (/^[0-9a-f]{40}$/.test(git)) return git;
  } catch {}
  for (const candidate of [process.env.VERCEL_GIT_COMMIT_SHA,process.env.GITHUB_SHA,process.env.COMMIT_SHA,process.env.RELEASE_SHA]) {
    if (typeof candidate==="string" && /^[0-9a-f]{40}$/i.test(candidate)) return candidate.toLowerCase();
  }
  return "unknown";
}
const output={ commit:currentCommit(), builtAt:new Date().toISOString(), project:"mavvix-software" };
mkdirSync(join(root,"public"), {recursive:true});
writeFileSync(join(root,"public","release.json"),JSON.stringify(output,null,2)+"\n");
console.log("Public release marker: "+output.commit+" (no secrets)");
