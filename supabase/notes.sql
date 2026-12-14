-- Run this once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.sticky_notes (
  id uuid primary key default gen_random_uuid(),
  to_name text not null check (char_length(to_name) between 1 and 80),
  from_name text check (from_name is null or char_length(from_name) <= 80),
  message text not null check (char_length(message) between 1 and 600),
  color text not null check (color ~ '^#[0-9a-fA-F]{6}$'),
  rot numeric not null default 0 check (rot between -5 and 5),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.sticky_notes enable row level security;

-- Anyone can read notes that are not hidden.
drop policy if exists "read visible notes" on public.sticky_notes;
create policy "read visible notes" on public.sticky_notes
  for select using (hidden = false);

-- Anyone can add a note, but cannot hide, edit or delete anything.
drop policy if exists "add notes" on public.sticky_notes;
create policy "add notes" on public.sticky_notes
  for insert with check (hidden = false);

-- To remove a note later: Table Editor > sticky_notes > set hidden to true (or delete the row).
