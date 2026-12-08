// Server-only module: never import from a client component.
import { createHmac, randomUUID } from 'node:crypto';
import { openSqlite, StoreError } from './sqlite.mjs';
import { visitorTokenFromHeaders } from './visitor.mjs';
export { StoreError };
export const statuses = ['new', 'contacted', 'qualified', 'won', 'lost'];
let cached;
export function supabaseConfig() {
  const url = (process.env.LEADS_SUPABASE_URL || process.env.SUPABASE_URL || '').trim();
  const key = (process.env.LEADS_SUPABASE_SECRET_KEY || process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_API_KEY || '').trim();
  let serverKey = key.startsWith('sb_secret_');
  if (!serverKey && key.startsWith('eyJ')) {
    try { serverKey = JSON.parse(Buffer.from(key.split('.')[1], 'base64url').toString('utf8')).role === 'service_role'; } catch { /* Invalid key: collection stays disabled. */ }
  }
  return { url, key, serverKey };
}
export function storageConfigured() {
  const supabase = supabaseConfig();
  return Boolean((process.env.LEADS_STORAGE === 'supabase' && supabase.url && supabase.serverKey) ||
    (process.env.LEADS_STORAGE === 'sqlite' && process.env.LEADS_SQLITE_PATH && (process.env.NODE_ENV !== 'production' || process.env.LEADS_SQLITE_DURABLE === 'true')));
}
export function adminConfigured() {
  return Boolean(process.env.LEADS_SESSION_SECRET?.length >= 32 && /^scrypt:[a-f0-9]{32}:[a-f0-9]{128}$/.test(process.env.LEADS_ADMIN_PASSWORD_HASH || ''));
}
export function actorHash(headers) {
  const trusted = process.env.LEADS_TRUSTED_IP_HEADER;
  // Only configure this when the reverse proxy overwrites the header (never trusts client values).
  const ip = trusted ? (headers.get(trusted)?.split(',')[0]?.trim() || '') : '';
  const signedVisitor = visitorTokenFromHeaders(headers);
  // Prefer verified proxy IP for rate limiting; otherwise isolate individual browsers by
  // a signed, HttpOnly functional cookie. Missing/invalid cookies use the conservative pool.
  const actor = ip ? 'trusted-proxy:' + ip : signedVisitor ? 'signed-visitor:' + signedVisitor : 'unidentified';
  return createHmac('sha256', process.env.LEADS_SESSION_SECRET || '').update('rate:v2:' + actor).digest('hex');
}
export function newRecord(type, data, requestKey, hash) {
  return { id: 'MV-' + randomUUID(), request_key: requestKey, payload_hash: hash, lead_type: type, data, created_at: new Date().toISOString() };
}
export async function getStore() {
  if (!storageConfigured()) throw new Error('Lead storage is not configured');
  if (cached) return cached;
  if (process.env.LEADS_STORAGE === 'sqlite') {
    cached = openSqlite(process.env.LEADS_SQLITE_PATH, { production: process.env.NODE_ENV === 'production', durable: process.env.LEADS_SQLITE_DURABLE === 'true' });
  } else {
    const config = supabaseConfig();
    const origin = new URL(config.url);
    if (origin.protocol !== 'https:' || origin.pathname !== '/' || origin.username || origin.password || origin.search || origin.hash) throw new Error('Invalid Supabase project URL');
    const key = config.key;
    async function call(path, { method = 'GET', body, headers = {} } = {}) {
      const res = await fetch(new URL('/rest/v1/' + path, origin), {
        method, headers: { apikey: key, ...(key.startsWith('eyJ') ? { Authorization: 'Bearer ' + key } : {}), 'Content-Type': 'application/json', ...headers },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }), signal: AbortSignal.timeout(9000), cache: 'no-store', redirect: 'error',
      });
      if (!res.ok) {
        if (res.status === 409) throw new StoreError('conflict');
        throw new Error('Lead storage operation failed');
      }
      const text = await res.text(); return text ? JSON.parse(text) : null;
    }
    cached = {
      async health() { return (await call('rpc/mavvix_leads_health', { method: 'POST', body: {} })) === true; },
      async limit(key, maximum, window) { return call('rpc/mavvix_take_limit', { method: 'POST', body: { p_key: key, p_maximum: maximum, p_window_ms: window } }); },
      async put(record, actor) {
        const result = await call('rpc/mavvix_submit_lead', { method: 'POST', body: { p_record: record, p_actor: actor } });
        if (result.error) throw new StoreError(result.error);
        if (typeof result.id !== 'string') throw new Error('Storage did not acknowledge persistence');
        return result;
      },
      async list({ status = '', kind = '', offset = 0, limit = 50 } = {}) {
        const query = new URLSearchParams({ select: 'id,lead_type,data,created_at,status', order: 'created_at.desc,id.desc', limit: String(limit), offset: String(offset) });
        if (status) query.set('status', 'eq.' + status);
        if (kind === 'agency') query.set('lead_type','eq.partner');
        if (kind === 'referral' || kind === 'customer') {
          query.set('lead_type','eq.contact');
          if(kind==='referral')query.set('data->>requestedService','eq.Referral partner application');
          else query.set('or','(data->>requestedService.is.null,data->>requestedService.neq.Referral partner application)');
        }
        return call('mavvix_leads?' + query);
      },
      async update(id, status) {
        const rows = await call('mavvix_leads?id=eq.' + encodeURIComponent(id), { method: 'PATCH', body: { status }, headers: { Prefer: 'return=representation' } });
        return Array.isArray(rows) && rows.length === 1;
      },
    };
  }
  return cached;
}
