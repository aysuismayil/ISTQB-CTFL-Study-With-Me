-- Run in the Supabase SQL Editor. One versioned document per learner.
begin;
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 1 check (revision > 0),
  data jsonb not null check (jsonb_typeof(data) = 'object' and data @> '{"version":1}'),
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
revoke all on public.progress from public, anon, authenticated;
grant select, insert, update on public.progress to authenticated;
drop policy if exists own_progress on public.progress;
create policy own_progress on public.progress for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
commit;
