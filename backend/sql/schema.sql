
create extension if not exists pgcrypto;

create table if not exists public.exam_attempts (
    id uuid primary key,
    user_id uuid not null default auth.uid()
        references auth.users(id) on delete cascade,
    exam jsonb not null,
    status text not null
        check (status in ('in_progress', 'completed', 'abandoned')),
    result jsonb,
    started_at timestamptz not null default now(),
    expires_at timestamptz,
    updated_at timestamptz not null default now()
);

create index if not exists exam_attempts_user_updated_idx
on public.exam_attempts (user_id, updated_at desc);

create unique index if not exists one_active_exam_per_student
on public.exam_attempts (user_id)
where status = 'in_progress';

alter table public.exam_attempts enable row level security;

drop policy if exists "Students read own attempts"
on public.exam_attempts;

create policy "Students read own attempts"
on public.exam_attempts for select
using (auth.uid() = user_id);

drop policy if exists "Students insert own attempts"
on public.exam_attempts;

create policy "Students insert own attempts"
on public.exam_attempts for insert
with check (auth.uid() = user_id);

drop policy if exists "Students update own attempts"
on public.exam_attempts;

create policy "Students update own attempts"
on public.exam_attempts for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

grant select, insert, update
on public.exam_attempts
to authenticated;
