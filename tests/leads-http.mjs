// Local integration only. Never calls production or messaging services.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { randomUUID, randomBytes } from 'node:crypto';
import assert from 'node:assert/strict';
import { hashPassword } from '../src/lib/leads/auth.mjs';
const mode = process.env.LEADS_HTTP_PRODUCTION === 'true' ? 'start' : 'dev';
const dir = mkdtempSync(join(mode === 'start' ? dirname(process.cwd()) : tmpdir(), '.mavvix-http-fixture-'));
const password = 'Local fixture only ' + randomBytes(16).toString('hex');
const base = 'http://127.0.0.1:4177';
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next',mode,'--hostname','127.0.0.1','--port','4177'], {
  env: { ...process.env, NODE_ENV:mode === 'start' ? 'production' : 'development', NEXT_PUBLIC_SITE_URL:base, LEADS_STORAGE:'sqlite', LEADS_SQLITE_PATH:join(dir,'leads.sqlite'), LEADS_SQLITE_DURABLE:'true', LEADS_INTAKE_ENABLED:'true', LEADS_SESSION_SECRET:randomBytes(32).toString('hex'), LEADS_ADMIN_PASSWORD_HASH:await hashPassword(password), LEADS_TRUSTED_IP_HEADER:'x-test-ip' },
  stdio:['ignore','pipe','pipe'],
});
let logs='';server.stdout.on('data',b=>{logs+=b});server.stderr.on('data',b=>{logs+=b});
const pause = ms => new Promise(r=>setTimeout(r,ms));
const payload = { locale:'ar',name:'=HYPERLINK("fixture")',phone:'0000000000',requestedService:'صفحة هبوط',description:'طلب اختباري محلي لا يتم إرساله لأي شخص' };
async function post(body,key=randomUUID(),extra={}) {return fetch(base+'/api/leads',{method:'POST',headers:{Origin:base,'Content-Type':'application/json','Idempotency-Key':key,...extra},body:JSON.stringify(body)});}
try {
  let ready=false;
  for(let i=0;i<60;i++){try{const r=await fetch(base+'/api/leads');if(r.ok){ready=true;assert.equal((await r.json()).enabled,true);break}}catch{}await pause(500);}
  assert.equal(ready,true,'Local server did not start: '+logs.slice(-2000));
  let r=await fetch(base+'/api/admin/leads');assert.equal(r.status,401);
  r=await fetch(base+'/admin/leads',{redirect:'manual'});assert.ok([307,308].includes(r.status));assert.equal(r.headers.get('location'),'/admin/login');
  r=await fetch(base+'/api/admin/session',{method:'POST',headers:{Origin:'https://evil.example','Content-Type':'application/json'},body:JSON.stringify({password})});assert.equal(r.status,403);
  r=await fetch(base+'/api/admin/session',{method:'POST',headers:{Origin:base,'Content-Type':'application/json'},body:JSON.stringify({password:'wrong'})});assert.equal(r.status,401);
  r=await fetch(base+'/api/admin/session',{method:'POST',headers:{Origin:base,'Content-Type':'application/json'},body:JSON.stringify({password})});assert.equal(r.status,200);const cookie=r.headers.get('set-cookie').split(';')[0];assert.ok(r.headers.get('set-cookie').includes('HttpOnly'));
  if(mode==='start'){assert.ok(cookie.startsWith('__Host-'));assert.ok(r.headers.get('set-cookie').includes('Secure'));}
  r=await post({...payload,fax:'spam'});assert.equal(r.status,400);
  r=await post(payload,randomUUID(),{Origin:'https://evil.example'});assert.equal(r.status,403);
  r=await post({locale:'ar'});assert.equal(r.status,400);
  r=await post({...payload,description:'أ'.repeat(9000)});assert.equal(r.status,413);
  const campaign={...payload,businessType:'Local business',budget:'10,000 - 20,000 جنيه',startTime:'خلال أسبوع',growthContext:{kind:'campaign',sector:'home-care',company:'Fixture Business',role:'owner'}};
  const referral={...payload,requestedService:'Referral partner application',growthContext:{kind:'referral',region:'Fixture Region',experience:'Sales',role:'Referral only',network:'Local businesses fixture',consent:true}};
  r=await post({...campaign,budget:''});assert.equal(r.status,400);
  r=await post({...campaign,growthContext:{...campaign.growthContext,role:'invalid'}});assert.equal(r.status,400);
  r=await post({...payload,requestedService:'Referral partner application'});assert.equal(r.status,400);
  r=await post({...referral,growthContext:{...referral.growthContext,consent:false}});assert.equal(r.status,400);
  r=await post(payload,randomUUID(),{Referer:base+'/ar/campaigns/home-care'});assert.equal(r.status,400);
  const key=randomUUID();r=await post(payload,key);assert.equal(r.status,201);const receipt=await r.json();assert.ok(receipt.requestId.startsWith('MV-'));
  r=await post(payload,key);assert.equal(r.status,200);assert.equal((await r.json()).requestId,receipt.requestId);
  r=await post({...payload,name:'Changed'},key);assert.equal(r.status,409);
  r=await fetch(base+'/api/admin/leads',{headers:{Cookie:cookie}});assert.equal(r.status,200);assert.ok(r.headers.get('cache-control').includes('no-store'));let result=await r.json();assert.equal(result.data.length,1);assert.equal(result.data[0].data.description,payload.description);
  r=await fetch(base+'/api/admin/leads',{method:'PATCH',headers:{Cookie:cookie,Origin:'https://evil.example','Content-Type':'application/json'},body:JSON.stringify({id:receipt.requestId,status:'won'})});assert.equal(r.status,403);
  r=await fetch(base+'/api/admin/leads',{method:'PATCH',headers:{Cookie:cookie,Origin:base,'Content-Type':'application/json'},body:JSON.stringify({id:receipt.requestId,status:'qualified'})});assert.equal(r.status,200);
  r=await fetch(base+'/api/admin/leads?status=qualified&format=csv',{headers:{Cookie:cookie}});assert.equal(r.status,200);assert.ok((await r.text()).includes("'=HYPERLINK"));
  r=await post(campaign);assert.equal(r.status,201);
  r=await post(referral);assert.equal(r.status,201);
  r=await fetch(base+'/api/admin/leads',{headers:{Cookie:cookie}});assert.equal(r.status,200);
  result=await r.json();assert.equal(result.data.length,3);
  assert.ok(result.data.some(x=>x.data.description.includes('CAMPAIGN: home-care')&&x.data.description.includes('Company: Fixture Business')));
  assert.ok(result.data.some(x=>x.data.requestedService==='Referral partner application'&&x.data.description.startsWith('REFERRAL_PARTNER_APPLICATION')));
  r=await fetch(base+'/api/admin/insights?days=7',{headers:{Cookie:cookie}});assert.equal(r.status,200);
  const insight=(await r.json()).leads.data;assert.deepEqual(insight.kindCounts,{customer:2,referral:1,agency:0});
  assert.equal(insight.customerStatuses.new,1);assert.equal(insight.customerStatuses.qualified,1);
  assert.ok(!insight.customerServices.some(x=>x.name==='Referral partner application'));
  r=await fetch(base+'/api/admin/leads?kind=referral',{headers:{Cookie:cookie}});assert.equal(r.status,200);
  result=await r.json();assert.equal(result.data.length,1);assert.equal(result.data[0].data.requestedService,'Referral partner application');
  r=await fetch(base+'/api/admin/leads?kind=customer',{headers:{Cookie:cookie}});assert.equal(r.status,200);assert.equal((await r.json()).data.length,2);
  r=await fetch(base+'/api/admin/leads?kind=agency',{headers:{Cookie:cookie}});assert.equal(r.status,200);assert.equal((await r.json()).data.length,0);
  r=await fetch(base+'/api/admin/leads?kind=invalid',{headers:{Cookie:cookie}});assert.equal(r.status,400);
  r=await fetch(base+'/api/admin/leads?kind=referral&format=csv',{headers:{Cookie:cookie}});assert.equal(r.status,200);assert.ok((await r.text()).includes('REFERRAL_PARTNER_APPLICATION'));
  for(let i=0;i<2;i++){r=await post({...payload,name:'Another '+i});assert.equal(r.status,201);}
  r=await post({...payload,name:'Blocked'});assert.equal(r.status,429);
  r=await fetch(base+'/api/admin/leads?status=invalid',{headers:{Cookie:cookie}});assert.equal(r.status,400);
  r=await fetch(base+'/api/admin/session',{method:'DELETE',headers:{Cookie:cookie,Origin:base}});assert.equal(r.status,200);assert.ok(r.headers.get('set-cookie').includes('Max-Age=0'));
  console.log('PASS HTTP intake, receipts, dedupe/conflict, optional fields, abuse controls, authentication, CSRF, status, CSV and logout');
} finally {
  server.kill('SIGTERM');await new Promise(r=>server.once('exit',r));rmSync(dir,{recursive:true,force:true});
}
