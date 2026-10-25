// Strictly necessary anti-abuse cookie: random, signed, HttpOnly and not shared with GA4.
// This isolates legitimate visitors when the hosting proxy does not expose a verified client IP.
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const visitorCookieName = process.env.NODE_ENV === "production"
  ? "__Host-mavvix-visitor" : "mavvix-visitor";

function hmac(value) {
  return createHmac("sha256", process.env.LEADS_SESSION_SECRET || "")
    .update("lead-visitor:v1:" + value).digest("base64url");
}
export function newVisitorToken() {
  const token = randomBytes(24).toString("base64url");
  return token + "." + hmac(token);
}
export function validVisitorToken(value) {
  if (typeof value !== "string" || value.length > 160) return false;
  const parts = value.split(".");
  if (parts.length !== 2 || !/^[A-Za-z0-9_-]{32}$/.test(parts[0]) || !/^[A-Za-z0-9_-]{43}$/.test(parts[1])) return false;
  const expected = Buffer.from(hmac(parts[0]));
  const actual = Buffer.from(parts[1]);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
export function visitorTokenFromHeaders(headers) {
  const cookie = headers.get("cookie") || "";
  const found = cookie.split(";").map(x => x.trim()).find(x => x.startsWith(visitorCookieName + "="));
  const token = found?.slice(visitorCookieName.length + 1);
  return validVisitorToken(token) ? token : null;
}
export function visitorCookie(token) {
  return visitorCookieName + "=" + token + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800" +
    (process.env.NODE_ENV === "production" ? "; Secure" : "");
}
export function ensureVisitorCookie(headers) {
  const existing = visitorTokenFromHeaders(headers);
  return existing ? null : visitorCookie(newVisitorToken());
}
