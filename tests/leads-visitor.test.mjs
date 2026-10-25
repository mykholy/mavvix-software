import { test } from "node:test";
import assert from "node:assert/strict";
import { actorHash } from "../src/lib/leads/store.mjs";
import { ensureVisitorCookie, newVisitorToken, visitorCookieName, visitorTokenFromHeaders, validVisitorToken } from "../src/lib/leads/visitor.mjs";

test("valid visitors get independent stable rate limit buckets without a trusted proxy header", () => {
 const old = process.env.LEADS_SESSION_SECRET;
 const ip = process.env.LEADS_TRUSTED_IP_HEADER;
 process.env.LEADS_SESSION_SECRET = "test-only-32-character-secret-for-rate";
 delete process.env.LEADS_TRUSTED_IP_HEADER;
 try {
   const token1 = newVisitorToken(), token2 = newVisitorToken();
   assert.equal(validVisitorToken(token1),true);
   assert.equal(validVisitorToken(token2),true);
   const a = new Headers({cookie: visitorCookieName+"="+token1});
   const b = new Headers({cookie: visitorCookieName+"="+token2});
   assert.equal(visitorTokenFromHeaders(a),token1);
   assert.equal(actorHash(a),actorHash(a));
   assert.notEqual(actorHash(a),actorHash(b));
   assert.equal(ensureVisitorCookie(a),null);
   const issued=ensureVisitorCookie(new Headers());
   assert.ok(issued?.includes("HttpOnly"));
   assert.ok(issued?.includes("SameSite=Lax"));
   assert.equal(actorHash(new Headers()),actorHash(new Headers()),"unidentified clients remain pooled");
 } finally {
   if (old===undefined) delete process.env.LEADS_SESSION_SECRET; else process.env.LEADS_SESSION_SECRET=old;
   if (ip===undefined) delete process.env.LEADS_TRUSTED_IP_HEADER; else process.env.LEADS_TRUSTED_IP_HEADER=ip;
 }
});
test("invalid or forged rate cookies do not choose arbitrary buckets", () => {
 const old=process.env.LEADS_SESSION_SECRET;
 process.env.LEADS_SESSION_SECRET="test-only-32-character-secret-for-rate";
 try {
  const valid=newVisitorToken();
  const corrupted=valid.slice(0,-1)+(valid.at(-1)==="A"?"B":"A");
  assert.equal(validVisitorToken(corrupted),false);
  const a=new Headers({cookie:visitorCookieName+"="+corrupted});
  assert.equal(visitorTokenFromHeaders(a),null);
  assert.equal(actorHash(a),actorHash(new Headers()));
 } finally {
  if(old===undefined) delete process.env.LEADS_SESSION_SECRET; else process.env.LEADS_SESSION_SECRET=old;
 }
});
