-- Run in the user's own Supabase SQL editor. Additive migration; no unrelated tables are dropped.
begin;
create table if not exists public.mavvix_leads (
  id text primary key, request_key uuid not null unique, payload_hash text not null,
  lead_type text not null check (lead_type in ('contact','partner')), data jsonb not null,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new','contacted','qualified','won','lost'))
);
create index if not exists mavvix_leads_created on public.mavvix_leads(created_at desc,id desc);
create table if not exists public.mavvix_limits (key text primary key, count integer not null, expires bigint not null);
alter table public.mavvix_leads enable row level security;
alter table public.mavvix_limits enable row level security;
revoke all on public.mavvix_leads,public.mavvix_limits from public,anon,authenticated;
grant select,insert,update on public.mavvix_leads to service_role;
grant select,insert,update,delete on public.mavvix_limits to service_role;

create or replace function public.mavvix_take_limit(p_key text,p_maximum integer,p_window_ms bigint)
returns boolean language plpgsql security invoker set search_path=public,pg_temp as $$
declare t bigint := floor(extract(epoch from clock_timestamp())*1000)::bigint; r public.mavvix_limits;
begin
  perform pg_advisory_xact_lock(hashtextextended(p_key,0));
  select * into r from public.mavvix_limits where key=p_key;
  if found and r.expires>t and r.count>=p_maximum then return false; end if;
  insert into public.mavvix_limits(key,count,expires) values(p_key,1,t+p_window_ms)
  on conflict(key) do update set count=case when mavvix_limits.expires<=t then 1 else mavvix_limits.count+1 end,
    expires=case when mavvix_limits.expires<=t then excluded.expires else mavvix_limits.expires end;
  delete from public.mavvix_limits where expires<=t;
  return true;
end; $$;
create or replace function public.mavvix_submit_lead(p_record jsonb,p_actor text)
returns jsonb language plpgsql security invoker set search_path=public,pg_temp as $$
declare r public.mavvix_leads;
begin
  perform pg_advisory_xact_lock(hashtextextended(p_record->>'request_key',1));
  select * into r from public.mavvix_leads where request_key=(p_record->>'request_key')::uuid;
  if found then
    if r.payload_hash<>p_record->>'payload_hash' then return jsonb_build_object('error','conflict'); end if;
    return jsonb_build_object('id',r.id,'duplicate',true);
  end if;
  if not public.mavvix_take_limit('submit:'||p_actor,5,900000) then return jsonb_build_object('error','rate_limit'); end if;
  insert into public.mavvix_leads(id,request_key,payload_hash,lead_type,data,created_at)
  values(p_record->>'id',(p_record->>'request_key')::uuid,p_record->>'payload_hash',p_record->>'lead_type',p_record->'data',(p_record->>'created_at')::timestamptz);
  return jsonb_build_object('id',p_record->>'id','duplicate',false);
end; $$;
create or replace function public.mavvix_leads_health() returns boolean language sql security invoker set search_path=public,pg_temp as $$
  select exists(select 1 from information_schema.columns where table_schema='public' and table_name='mavvix_leads' and column_name='request_key')
    and has_table_privilege(current_user,'public.mavvix_leads','SELECT')
    and has_table_privilege(current_user,'public.mavvix_leads','INSERT')
    and has_table_privilege(current_user,'public.mavvix_leads','UPDATE')
    and has_table_privilege(current_user,'public.mavvix_limits','SELECT')
    and has_table_privilege(current_user,'public.mavvix_limits','INSERT')
    and has_table_privilege(current_user,'public.mavvix_limits','UPDATE')
    and has_table_privilege(current_user,'public.mavvix_limits','DELETE');
$$;
revoke all on function public.mavvix_take_limit(text,integer,bigint),public.mavvix_submit_lead(jsonb,text),public.mavvix_leads_health() from public,anon,authenticated;
grant execute on function public.mavvix_take_limit(text,integer,bigint),public.mavvix_submit_lead(jsonb,text),public.mavvix_leads_health() to service_role;
commit;
