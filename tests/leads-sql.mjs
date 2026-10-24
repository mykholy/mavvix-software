// Optional isolated PostgreSQL test: install @electric-sql/pglite@0.5.11 in a temporary directory.
// Set PGLITE_MODULE to that installation's dist/index.js file URL.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
const { PGlite } = await import(process.env.PGLITE_MODULE || '@electric-sql/pglite');
const pg = new PGlite();
await pg.exec('create role anon;create role authenticated;create role service_role bypassrls;');
await pg.exec(readFileSync(new URL('../database/leads-supabase.sql',import.meta.url),'utf8'));
await pg.exec('set role service_role');
const r={id:'MV-'+randomUUID(),request_key:randomUUID(),payload_hash:'fixture',lead_type:'contact',data:{name:'SQL fixture'},created_at:new Date().toISOString()};
async function put(x,actor='fixture'){return (await pg.query('select public.mavvix_submit_lead($1::jsonb,$2) as result',[JSON.stringify(x),actor])).rows[0].result;}
assert.equal((await pg.query('select public.mavvix_leads_health() as ready')).rows[0].ready,true);
assert.equal((await put(r)).duplicate,false);assert.equal((await put(r)).duplicate,true);
assert.equal((await put({...r,payload_hash:'changed'})).error,'conflict');
for(let i=0;i<4;i++)await put({...r,id:'MV-'+randomUUID(),request_key:randomUUID()});
assert.equal((await put({...r,id:'MV-'+randomUUID(),request_key:randomUUID()})).error,'rate_limit');
assert.equal((await pg.query('select count(*) as n from public.mavvix_leads')).rows[0].n,5);
await pg.exec('reset role;revoke insert on public.mavvix_leads from service_role;set role service_role');
assert.equal((await pg.query('select public.mavvix_leads_health() as ready')).rows[0].ready,false);
await pg.exec('reset role;grant insert on public.mavvix_leads to service_role;set role anon');
await assert.rejects(pg.query('select * from public.mavvix_leads'));
await assert.rejects(pg.query('select public.mavvix_leads_health()'));
await pg.exec('set role authenticated');
await assert.rejects(pg.query('select * from public.mavvix_leads'));
await pg.close();console.log('PASS PostgreSQL migration, insert, deduplication, conflict, rate limit, readiness and access denial');
