-- HoopCraft initial schema
-- Apply via Supabase SQL editor or: supabase db push

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  streak_days int not null default 0,
  last_active_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.plays (
  id text primary key,
  slug text not null unique,
  index int not null,
  name text not null,
  aliases text[] not null default '{}',
  category text not null,
  difficulty text not null,
  definition text not null,
  coaching_tips text[] not null default '{}',
  tags text[] not null default '{}',
  frames jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.user_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  play_id text not null references public.plays (id) on delete cascade,
  mastery int not null default 0 check (mastery between 0 and 100),
  views int not null default 0,
  quiz_correct int not null default 0,
  quiz_attempts int not null default 0,
  last_studied_at timestamptz,
  primary key (user_id, play_id)
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  play_id text not null references public.plays (id) on delete cascade,
  correct boolean not null,
  answer text not null,
  created_at timestamptz not null default now()
);

-- RLS
alter table public.profiles enable row level security;
alter table public.plays enable row level security;
alter table public.user_progress enable row level security;
alter table public.quiz_attempts enable row level security;

create policy "Profiles are readable by owner"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Profiles are upsertable by owner"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Profiles are updatable by owner"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Plays are publicly readable"
  on public.plays for select
  to anon, authenticated
  using (true);

create policy "Progress readable by owner"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "Progress writable by owner"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "Progress updatable by owner"
  on public.user_progress for update
  using (auth.uid() = user_id);

create policy "Quiz attempts readable by owner"
  on public.quiz_attempts for select
  using (auth.uid() = user_id);

create policy "Quiz attempts insertable by owner"
  on public.quiz_attempts for insert
  with check (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Trigger-only helper: do not expose via PostgREST RPC
revoke execute on function public.handle_new_user() from public, anon, authenticated;
