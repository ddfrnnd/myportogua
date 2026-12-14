-- ============================================================================
-- DedeOS Portfolio Backoffice — Supabase Database & Storage Setup
-- Run this SQL once in Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Create the single-document JSONB table for all portfolio CMS content
create table if not exists public.portfolio_content (
  id text primary key default 'main',
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Keep updated_at fresh on every update
create or replace function public.touch_portfolio_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_portfolio_content_updated_at on public.portfolio_content;
create trigger trg_portfolio_content_updated_at
before update on public.portfolio_content
for each row
execute function public.touch_portfolio_updated_at();

-- 2. Enable Row Level Security (RLS)
-- Public visitors can read portfolio_content; writes only happen through
-- authenticated Next.js /api/admin/* routes using SUPABASE_SERVICE_ROLE_KEY.
alter table public.portfolio_content enable row level security;
grant select on table public.portfolio_content to anon, authenticated;

drop policy if exists "Allow public read of portfolio content" on public.portfolio_content;
create policy "Allow public read of portfolio content"
  on public.portfolio_content
  for select
  to anon, authenticated
  using (true);

-- 3. Create public Storage bucket for uploaded thumbnails, portraits & PDF resume
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  10485760, -- 10 MB max per file
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif', 'application/pdf']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public read policy for portfolio-media bucket
drop policy if exists "Public read portfolio media" on storage.objects;
create policy "Public read portfolio media"
  on storage.objects
  for select
  to public
  using (bucket_id = 'portfolio-media');

-- 4. Contact messages inbox table for Mail Me (/api/contact -> /admin Inbox)
-- Only server-side Next.js routes using SUPABASE_SERVICE_ROLE_KEY can insert/read/update/delete.
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null check (char_length(trim(email)) between 3 and 160),
  scope text not null default 'General Inquiry' check (char_length(trim(scope)) between 1 and 80),
  message text not null check (char_length(trim(message)) between 1 and 4000),
  is_read boolean not null default false,
  email_status text not null default 'skipped' check (email_status in ('sent', 'skipped', 'failed')),
  email_error text,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_messages_created_at
  on public.contact_messages (created_at desc);

create index if not exists idx_contact_messages_unread
  on public.contact_messages (created_at desc)
  where is_read = false;

alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from anon, authenticated;
