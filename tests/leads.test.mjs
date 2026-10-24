import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { storageConfigured, supabaseConfig } from '../src/lib/leads/store.mjs';
import { openSqlite } from '../src/lib/leads/sqlite.mjs';
import { csvCell, payloadHash, readJson, sameOrigin } from '../src/lib/leads/http.mjs';
import { hashPassword, verifyPassword, createSession, validSession, sessionSeconds } from '../src/lib/leads/auth.mjs';
const data = { name: 'Test fixture', phone: '0000000000', description: 'Local test only' };
function record(overrides = {}) { return { id: 'MV-' + randomUUID(), request_key: randomUUID(), payload_hash: payloadHash('contact', data), lead_type: 'contact', data, created_at: new Date().toISOString(), ...overrides }; }
test('durable storage survives connection close and independent process restart', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'mavvix-leads-')); const path = join(dir, 'leads.sqlite');
  try {
    const store = openSqlite(path); const r = record();
    assert.equal((await store.put(r, 'a')).id, r.id); store.close();
    const code = "import {openSqlite} from './src/lib/leads/sqlite.mjs';const s=openSqlite(process.argv[1]);console.log(JSON.stringify(await s.list()));s.close();";
    const child = spawnSync(process.execPath, ['--input-type=module', '-e', code, path], { cwd: process.cwd(), encoding: 'utf8' });
    assert.equal(child.status, 0, child.stderr); assert.equal(JSON.parse(child.stdout)[0].id, r.id);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test('idempotent retry returns one stored record; changed payload is rejected', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'mavvix-leads-')); const s = openSqlite(join(dir, 'db'));
  try {
    const r = record(); const results = await Promise.all(Array.from({ length: 12 }, () => s.put(r, 'a')));
    assert.equal(results.filter(x => !x.duplicate).length, 1); assert.equal((await s.list()).length, 1);
    await assert.rejects(s.put({ ...r, payload_hash: 'different' }, 'a'), { code: 'conflict' });
  } finally { s.close(); rmSync(dir, { recursive: true, force: true }); }
});
test('shared rate limit blocks a sixth new lead, allows retry, and persists on reopen', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'mavvix-leads-')); const path = join(dir, 'db'); let s = openSqlite(path);
  try {
    const first = record(); await s.put(first, 'a');
    for (let i = 0; i < 4; i++) await s.put(record(), 'a');
    await assert.rejects(s.put(record(), 'a'), { code: 'rate_limit' });
    assert.equal((await s.put(first, 'a')).duplicate, true);
    s.close(); s = openSqlite(path);
    await assert.rejects(s.put(record(), 'a'), { code: 'rate_limit' });
    await s.put(record(), 'different-actor');
    assert.equal((await s.list()).length, 6);
  } finally { s.close(); rmSync(dir, { recursive: true, force: true }); }
});
test('status updates and pagination retain stored details; unknown id is not updated', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'mavvix-leads-')); const s = openSqlite(join(dir, 'db'));
  try {
    const r = record(); await s.put(r, 'a');
    assert.equal(await s.update(r.id, 'qualified'), true);
    assert.equal((await s.list({ status: 'new' })).length, 0);
    assert.equal((await s.list({ status: 'qualified' }))[0].data.name, data.name);
    assert.equal((await s.list({ offset: 1 })).length, 0);
    assert.equal(await s.update('missing', 'won'), false);
    await assert.rejects(s.update(r.id, 'invalid'));
  } finally { s.close(); rmSync(dir, { recursive: true, force: true }); }
});
test('production refuses temporary or deployment-local SQLite paths and unverified storage', () => {
  assert.throws(() => openSqlite(join(tmpdir(), 'unsafe.sqlite'), { production: true, durable: true }));
  assert.throws(() => openSqlite(join(process.cwd(), 'unsafe.sqlite'), { production: true, durable: true }));
});
test('bounded parser rejects oversized multibyte/chunked bodies and invalid content types', async () => {
  const req = new Request('http://localhost/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ x: 'أ'.repeat(9000) }) });
  await assert.rejects(readJson(req), { status: 413 });
  await assert.rejects(readJson(new Request('http://localhost', { method: 'POST', body: '{}' })), { status: 415 });
});
test('cross-site mutation origin is rejected and spreadsheet formulas are inert', () => {
  delete process.env.NEXT_PUBLIC_SITE_URL;
  assert.equal(sameOrigin(new Request('https://mavvix.com/api/admin/leads', { headers: { Origin: 'https://evil.example' } }), true), false);
  assert.equal(sameOrigin(new Request('https://mavvix.com/api/admin/leads'), true), false);
  assert.equal(sameOrigin(new Request('https://mavvix.com/api/admin/leads', { headers: { Origin: 'https://mavvix.com' } }), true), true);
  for (const value of ['=1+1', '+123', '-1', '@SUM(A1)', '\t =1']) assert.ok(csvCell(value).startsWith('"\'')); 
  assert.equal(csvCell('a"b'), '"a""b"');
});
test('password, signature, expiry and credential rotation are enforced', async () => {
  process.env.LEADS_SESSION_SECRET = 'local-fixture-session-secret-32-characters';
  process.env.LEADS_ADMIN_PASSWORD_HASH = await hashPassword('Local fixture password 12345');
  assert.equal(await verifyPassword('wrong'), false); assert.equal(await verifyPassword('Local fixture password 12345'), true);
  const now = Date.now(); const token = createSession(now);
  assert.equal(validSession(token, now), true); assert.equal(validSession(token + 'x', now), false);
  assert.equal(validSession(token, now + sessionSeconds * 1000 + 1000), false);
  process.env.LEADS_ADMIN_PASSWORD_HASH = await hashPassword('Changed fixture password 12345');
  assert.equal(validSession(token, now), false);
});

test('Hostinger automatic environment aliases accept server keys and reject anonymous keys', () => {
  const names = ['LEADS_STORAGE','LEADS_SUPABASE_URL','LEADS_SUPABASE_SECRET_KEY','SUPABASE_URL','SUPABASE_SECRET_KEY','SUPABASE_SERVICE_ROLE_KEY','SUPABASE_API_KEY'];
  const old = Object.fromEntries(names.map(k => [k,process.env[k]]));
  try {
    for (const k of names) delete process.env[k];
    process.env.LEADS_STORAGE='supabase';process.env.SUPABASE_URL='https://fixture.supabase.co';
    process.env.SUPABASE_API_KEY='sb_publishable_fixture';assert.equal(storageConfigured(),false);
    process.env.SUPABASE_API_KEY='eyJ.'+Buffer.from(JSON.stringify({role:'anon'})).toString('base64url')+'.fixture';assert.equal(storageConfigured(),false);
    process.env.SUPABASE_API_KEY='sb_secret_fixture';assert.equal(storageConfigured(),true);assert.equal(supabaseConfig().url,'https://fixture.supabase.co');
    process.env.SUPABASE_API_KEY='eyJ.'+Buffer.from(JSON.stringify({role:'service_role'})).toString('base64url')+'.fixture';assert.equal(storageConfigured(),true);
    process.env.LEADS_SUPABASE_URL='https://explicit.supabase.co';assert.equal(supabaseConfig().url,'https://explicit.supabase.co');
  } finally { for(const k of names){ if(old[k]===undefined)delete process.env[k];else process.env[k]=old[k]; } }
});
