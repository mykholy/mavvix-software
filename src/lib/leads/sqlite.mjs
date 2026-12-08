import { createRequire } from 'node:module';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { mkdirSync, realpathSync, chmodSync } from 'node:fs';
const require = createRequire(import.meta.url);
export class StoreError extends Error {
  constructor(code) { super(code); this.code = code; }
}
export function openSqlite(path, { production = false, durable = false } = {}) {
  if (!isAbsolute(path)) throw new Error('SQLite requires an absolute path');
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const resolved = resolve(realpathSync(dirname(path)), path.split(sep).at(-1));
  if (production) {
    const inside = relative(realpathSync(process.cwd()), resolved);
    if (!durable || (!inside.startsWith('..' + sep) && inside !== '..') || /^\/(tmp|var\/tmp|dev|run)\//.test(resolved) || /\/(public_html|hbuilds|public|\.next)\//.test(resolved)) {
      throw new Error('SQLite production storage must be a verified private persistent directory outside deployment and temporary paths');
    }
  }
  const { DatabaseSync } = require('node:sqlite');
  const db = new DatabaseSync(resolved);
  chmodSync(resolved, 0o600);
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS mavvix_leads (
      id TEXT PRIMARY KEY, request_key TEXT NOT NULL UNIQUE, payload_hash TEXT NOT NULL,
      lead_type TEXT NOT NULL, data TEXT NOT NULL, created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','contacted','qualified','won','lost'))
    );
    CREATE INDEX IF NOT EXISTS mavvix_leads_created ON mavvix_leads(created_at DESC);
    CREATE TABLE IF NOT EXISTS mavvix_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL);`);
  function limited(key, maximum, window, now) {
    const row = db.prepare('SELECT count,expires FROM mavvix_limits WHERE key=?').get(key);
    if (row && row.expires > now && row.count >= maximum) return false;
    db.prepare(`INSERT INTO mavvix_limits(key,count,expires) VALUES(?,1,?)
      ON CONFLICT(key) DO UPDATE SET count=CASE WHEN expires<=? THEN 1 ELSE count+1 END,
      expires=CASE WHEN expires<=? THEN excluded.expires ELSE expires END`).run(key, now + window, now, now);
    db.prepare('DELETE FROM mavvix_limits WHERE expires<=?').run(now);
    return true;
  }
  function transaction(fn) {
    db.exec('BEGIN IMMEDIATE');
    try { const result = fn(); db.exec('COMMIT'); return result; }
    catch (e) { db.exec('ROLLBACK'); throw e; }
  }
  return {
    async health() { db.prepare('SELECT 1').get(); return true; },
    async limit(key, maximum, window) { return transaction(() => limited(key, maximum, window, Date.now())); },
    async put(record, actor) {
      return transaction(() => {
        const old = db.prepare('SELECT id,payload_hash FROM mavvix_leads WHERE request_key=?').get(record.request_key);
        if (old) {
          if (old.payload_hash !== record.payload_hash) throw new StoreError('conflict');
          return { id: old.id, duplicate: true };
        }
        if (!limited('submit:' + actor, 5, 15 * 60_000, Date.now())) throw new StoreError('rate_limit');
        db.prepare('INSERT INTO mavvix_leads(id,request_key,payload_hash,lead_type,data,created_at) VALUES(?,?,?,?,?,?)')
          .run(record.id, record.request_key, record.payload_hash, record.lead_type, JSON.stringify(record.data), record.created_at);
        return { id: record.id, duplicate: false };
      });
    },
    async list({ status = '', kind = '', offset = 0, limit = 50 } = {}) {
      const conditions = [], params = [];
      if (status) { conditions.push('status=?'); params.push(status); }
      if (kind === 'agency') conditions.push("lead_type='partner'");
      if (kind === 'referral' || kind === 'customer') {
        conditions.push("lead_type='contact'");
        conditions.push("COALESCE(json_extract(data,'$.requestedService'),'') "+(kind==='referral'?'=':'<>')+" ?");
        params.push('Referral partner application');
      }
      const where = conditions.length ? ' WHERE '+conditions.join(' AND ') : '';
      const rows = db.prepare('SELECT id,lead_type,data,created_at,status FROM mavvix_leads'+where+' ORDER BY created_at DESC,id DESC LIMIT ? OFFSET ?').all(...params,limit,offset);
      return rows.map(row => ({ ...row, data: JSON.parse(row.data) }));
    },
    async update(id, status) { return db.prepare('UPDATE mavvix_leads SET status=? WHERE id=?').run(status, id).changes > 0; },
    close() { db.close(); },
  };
}
