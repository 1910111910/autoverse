-- AUTOVERSE | Supabase PostgreSQL Schema & Row-Level Security Policies
-- Run this script in your Supabase project's SQL Editor.

create extension if not exists "pgcrypto";

-- 1. Saved Shortlist Items (per authenticated user)
create table if not exists public.shortlist_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  car_id text not null check (char_length(car_id) between 1 and 128),
  brand text not null check (char_length(brand) between 2 and 40),
  model text not null check (char_length(model) between 1 and 100),
  year integer not null check (year between 1950 and 2035),
  paint_name text not null check (char_length(paint_name) between 1 and 80),
  paint_hex text not null check (paint_hex ~ '^#[0-9a-fA-F]{6}$'),
  price_usd numeric not null check (price_usd > 0),
  image text not null check (char_length(image) between 1 and 240),
  created_at timestamptz not null default now(),
  unique (user_id, car_id)
);

create index if not exists idx_shortlist_items_user_id
  on public.shortlist_items(user_id);

alter table public.shortlist_items enable row level security;

drop policy if exists "Users can view their own shortlist" on public.shortlist_items;
create policy "Users can view their own shortlist"
  on public.shortlist_items
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can add to their own shortlist" on public.shortlist_items;
create policy "Users can add to their own shortlist"
  on public.shortlist_items
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own shortlist" on public.shortlist_items;
create policy "Users can update their own shortlist"
  on public.shortlist_items
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can remove from their own shortlist" on public.shortlist_items;
create policy "Users can remove from their own shortlist"
  on public.shortlist_items
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- 2. Feedback & Shortlist Inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique check (char_length(reference_code) between 4 and 32),
  user_id uuid references auth.users(id) on delete set null,
  source text not null check (source in ('inquire_section', 'shortlist_drawer')),
  topic text not null check (topic in ('Feedback', 'Shortlist Inquiry')),
  full_name text not null check (char_length(full_name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 160),
  subject_ref text not null default '' check (char_length(subject_ref) <= 160),
  vehicle_ids text[] not null default '{}'::text[] check (coalesce(array_length(vehicle_ids, 1), 0) <= 25),
  message text not null check (char_length(message) between 1 and 2000),
  status text not null default 'submitted' check (status in ('submitted', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

create index if not exists idx_inquiries_user_id_created_at
  on public.inquiries(user_id, created_at desc);

alter table public.inquiries enable row level security;

drop policy if exists "Authenticated users can view their own inquiries" on public.inquiries;
create policy "Authenticated users can view their own inquiries"
  on public.inquiries
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Authenticated users can submit inquiries as themselves" on public.inquiries;
create policy "Authenticated users can submit inquiries as themselves"
  on public.inquiries
  for insert
  to authenticated
  with check (auth.uid() = user_id and status = 'submitted');

drop policy if exists "Visitors can submit guest inquiries" on public.inquiries;
create policy "Visitors can submit guest inquiries"
  on public.inquiries
  for insert
  to anon
  with check (user_id is null and status = 'submitted');

-- 3. Explicit Role Grants
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.shortlist_items to authenticated;
grant insert on public.inquiries to anon, authenticated;
grant select on public.inquiries to authenticated;
