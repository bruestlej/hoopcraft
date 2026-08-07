-- HoopCraft Pro entitlements + free catalog allowlist

do $$ begin
  create type public.plan_tier as enum ('free', 'pro');
exception
  when duplicate_object then null;
end $$;

alter table public.profiles
  add column if not exists plan public.plan_tier not null default 'free';

alter table public.profiles
  add column if not exists plan_updated_at timestamptz not null default now();

create table if not exists public.entitlements (
  user_id uuid primary key references auth.users (id) on delete cascade,
  entitlement text not null default 'pro'
    check (entitlement in ('pro')),
  status text not null default 'inactive'
    check (status in ('active', 'grace', 'billing_retry', 'expired', 'refunded', 'inactive')),
  store text
    check (store is null or store in ('app_store', 'play_store', 'stripe', 'promo')),
  product_id text,
  store_transaction_id text,
  original_transaction_id text,
  revenuecat_app_user_id text,
  expires_at timestamptz,
  will_renew boolean not null default false,
  raw jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists entitlements_status_expires_idx
  on public.entitlements (status, expires_at);

create table if not exists public.entitlement_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  provider text not null,
  event_id text not null,
  event_type text not null,
  payload jsonb not null,
  created_at timestamptz not null default now(),
  unique (provider, event_id)
);

create table if not exists public.free_play_ids (
  play_id text primary key references public.plays (id) on delete cascade,
  sort_order int not null default 0
);

create table if not exists public.quiz_daily_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  rounds int not null default 0 check (rounds >= 0),
  primary key (user_id, day)
);

alter table public.entitlements enable row level security;
alter table public.entitlement_events enable row level security;
alter table public.free_play_ids enable row level security;
alter table public.quiz_daily_usage enable row level security;

drop policy if exists "Entitlements readable by owner" on public.entitlements;
create policy "Entitlements readable by owner"
  on public.entitlements for select
  using (auth.uid() = user_id);

drop policy if exists "Free play ids are publicly readable" on public.free_play_ids;
create policy "Free play ids are publicly readable"
  on public.free_play_ids for select
  to anon, authenticated
  using (true);

drop policy if exists "Quiz daily usage readable by owner" on public.quiz_daily_usage;
create policy "Quiz daily usage readable by owner"
  on public.quiz_daily_usage for select
  using (auth.uid() = user_id);

-- No client writes to entitlements / events / free_play_ids / quiz_daily_usage (service role only)

create or replace function public.sync_profile_plan()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  next_plan public.plan_tier := 'free';
begin
  if new.status in ('active', 'grace', 'billing_retry')
     and (new.expires_at is null or new.expires_at > now()) then
    next_plan := 'pro';
  end if;

  update public.profiles
  set plan = next_plan,
      plan_updated_at = now(),
      updated_at = now()
  where id = new.user_id;

  return new;
end;
$$;

drop trigger if exists entitlements_sync_profile_plan on public.entitlements;
create trigger entitlements_sync_profile_plan
  after insert or update on public.entitlements
  for each row execute procedure public.sync_profile_plan();

revoke execute on function public.sync_profile_plan() from public, anon, authenticated;

-- Free catalog = all intro plays currently in the seed (25)
insert into public.free_play_ids (play_id, sort_order) values
  ('play-001', 1),
  ('play-009', 2),
  ('play-010', 3),
  ('play-013', 4),
  ('play-016', 5),
  ('play-017', 6),
  ('play-018', 7),
  ('play-019', 8),
  ('play-022', 9),
  ('play-024', 10),
  ('play-025', 11),
  ('play-027', 12),
  ('play-038', 13),
  ('play-042', 14),
  ('play-053', 15),
  ('play-054', 16),
  ('play-058', 17),
  ('play-076', 18),
  ('play-079', 19),
  ('play-081', 20),
  ('play-087', 21),
  ('play-093', 22),
  ('play-098', 23),
  ('play-105', 24),
  ('play-108', 25)
on conflict (play_id) do update set sort_order = excluded.sort_order;
