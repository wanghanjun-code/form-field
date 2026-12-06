-- Run once in the Supabase SQL editor for your own project.
-- The browser has no read/write access to enquiries or the submit function.
create table if not exists public.rfq_submissions (
  id uuid primary key,
  payload jsonb not null,
  fingerprint text not null,
  status text not null default 'new' check (status in ('new','contacted','quoted','closed')),
  created_at timestamptz not null default now()
);
create index if not exists rfq_rate_limit_idx on public.rfq_submissions (fingerprint, created_at);
alter table public.rfq_submissions enable row level security;
revoke all on public.rfq_submissions from anon, authenticated;
grant select, insert, update, delete on public.rfq_submissions to service_role;

create or replace function public.submit_inquiry(p_id uuid, p_payload jsonb, p_fingerprint text)
returns uuid language plpgsql security invoker set search_path = '' as $$
begin
  -- Lock per fingerprint to make the count + insert atomic across server instances.
  perform pg_advisory_xact_lock(hashtextextended(p_fingerprint, 0));
  if exists(select 1 from public.rfq_submissions where id = p_id) then
    return p_id;
  end if;
  if (select count(*) from public.rfq_submissions where fingerprint = p_fingerprint and created_at > now() - interval '15 minutes') >= 5 then
    raise exception 'RATE_LIMITED';
  end if;
  insert into public.rfq_submissions(id,payload,fingerprint) values(p_id,p_payload,p_fingerprint);
  return p_id;
end;
$$;
revoke all on function public.submit_inquiry(uuid,jsonb,text) from public, anon, authenticated;
grant execute on function public.submit_inquiry(uuid,jsonb,text) to service_role;

-- Follow up on new requests through the protected Supabase dashboard.
-- Do not create a public SELECT policy for this table.
