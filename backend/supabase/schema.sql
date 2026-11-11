-- ScoreWise: activity tracking and admin dashboard.
-- Run this once in Supabase: SQL Editor, New query, paste everything, Run.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text check (full_name is null or char_length(full_name) <= 60),
  school text check (school is null or char_length(school) <= 80),
  avatar_url text check (avatar_url is null or char_length(avatar_url) <= 80000),
  searchable boolean not null default true,
  created_at timestamptz not null default now(),
  last_login timestamptz not null default now()
);
-- If you already created the table in an earlier run, these lines add anything that is missing.
alter table public.profiles add column if not exists school text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists searchable boolean not null default true;
alter table public.profiles drop column if exists email;
create index if not exists profiles_name_idx on public.profiles (lower(full_name));

create table if not exists public.presence (
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text,
  status text not null default 'browsing',
  last_seen timestamptz not null default now()
);

create table if not exists public.events (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  name text,
  type text not null check (type in ('signup', 'login', 'exam_start', 'exam_finish')),
  detail text check (detail is null or char_length(detail) <= 120),
  created_at timestamptz not null default now()
);
create index if not exists events_created_idx on public.events (created_at desc);
create index if not exists presence_seen_idx on public.presence (last_seen desc);

-- The people allowed into the admin dashboard. Nobody can read or change this table from the browser.
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.profiles enable row level security;
alter table public.presence enable row level security;
alter table public.events enable row level security;
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
grant execute on function public.is_admin() to authenticated;

-- profiles
-- Signed in students can find other students who have left "searchable" on. Emails are never stored here.
drop policy if exists "profiles read own or admin" on public.profiles;
drop policy if exists "profiles search" on public.profiles;
create policy "profiles search" on public.profiles for select to authenticated
  using (searchable or id = auth.uid() or public.is_admin());
drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own" on public.profiles for insert to authenticated
  with check (id = auth.uid());
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

-- presence
drop policy if exists "presence read own or admin" on public.presence;
create policy "presence read own or admin" on public.presence for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
drop policy if exists "presence insert own" on public.presence;
create policy "presence insert own" on public.presence for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists "presence update own" on public.presence;
create policy "presence update own" on public.presence for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- events
drop policy if exists "events read admin" on public.events;
create policy "events read admin" on public.events for select to authenticated
  using (public.is_admin());
drop policy if exists "events insert own" on public.events;
create policy "events insert own" on public.events for insert to authenticated
  with check (user_id = auth.uid());

-- STEP 2 (run after you create the admin user in Authentication, Users):
-- insert into public.admins (user_id)
-- select id from auth.users where email = 'ojodavidoluwadarasimi100+admin@gmail.com';
