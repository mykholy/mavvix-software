import { createHmac, createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { adminConfigured } from './store.mjs';
const derive = promisify(scrypt);
export const cookieName = process.env.NODE_ENV === 'production' ? '__Host-mavvix-admin' : 'mavvix-admin';
export const sessionSeconds = 8 * 60 * 60;
export async function hashPassword(password) {
  if (typeof password !== 'string' || password.length < 16 || Buffer.byteLength(password) > 256) throw new Error('Use a password of 16–256 characters');
  const salt = randomBytes(16).toString('hex');
  const key = await derive(password, salt, 64);
  return 'scrypt:' + salt + ':' + key.toString('hex');
}
export async function verifyPassword(password) {
  if (!adminConfigured() || typeof password !== 'string' || Buffer.byteLength(password) > 256) return false;
  const [, salt, expected] = process.env.LEADS_ADMIN_PASSWORD_HASH.split(':');
  const actual = await derive(password, salt, 64);
  return timingSafeEqual(Buffer.from(expected, 'hex'), actual);
}
function version() { return createHash('sha256').update(process.env.LEADS_ADMIN_PASSWORD_HASH || '').digest('hex'); }
function sign(value) { return createHmac('sha256', process.env.LEADS_SESSION_SECRET || '').update(value).digest('base64url'); }
export function createSession(now = Date.now()) {
  if (!adminConfigured()) throw new Error('Admin credentials are not configured');
  const value = Buffer.from(JSON.stringify({ exp: Math.floor(now / 1000) + sessionSeconds, v: version(), nonce: randomBytes(16).toString('hex') })).toString('base64url');
  return value + '.' + sign(value);
}
export function validSession(token, now = Date.now()) {
  if (!adminConfigured() || typeof token !== 'string' || token.length > 1024) return false;
  const [value, signature, extra] = token.split('.');
  if (extra || !value || !signature) return false;
  const expected = Buffer.from(sign(value)); const actual = Buffer.from(signature);
  if (actual.length !== expected.length || !timingSafeEqual(expected, actual)) return false;
  try {
    const data = JSON.parse(Buffer.from(value, 'base64url').toString('utf8'));
    const current = Math.floor(now / 1000);
    return Number.isInteger(data.exp) && data.exp > current && data.exp <= current + sessionSeconds && data.v === version();
  } catch { return false; }
}
export function authenticated(request) {
  const cookie = request.headers.get('cookie')?.split(';').map(x => x.trim()).find(x => x.startsWith(cookieName + '='));
  return validSession(cookie?.slice(cookieName.length + 1));
}
export function sessionCookie(value, maxAge = sessionSeconds) {
  return cookieName + '=' + value + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=' + maxAge + (process.env.NODE_ENV === 'production' ? '; Secure' : '');
}
