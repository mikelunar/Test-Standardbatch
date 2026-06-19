-- Standard Batch — products schema
-- Run this in the Supabase SQL editor (or `supabase db` migration).

create table if not exists public.products (
  id          bigint generated always as identity primary key,
  number      text        not null,
  roast       text        not null,
  name        text        not null,
  tagline     text        not null default '',
  tags        text[]      not null default '{}',
  description text        not null default '',
  image       text        not null,
  accent      text        not null,
  accent_to   text        not null,
  tag_text    text        not null,
  sort_order  int         not null default 0,
  created_at  timestamptz not null default now()
);

-- Public read-only access (this is a marketing site; orders happen off-site).
alter table public.products enable row level security;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products
  for select
  using (true);
