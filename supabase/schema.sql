-- ---------------------------------------------------------------------------
-- Falodi Makeover & Beauty Academy — Supabase schema
-- Stores enquiry / booking form submissions from the Contact page.
-- Run this in the Supabase SQL editor.
-- ---------------------------------------------------------------------------

create table if not exists public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  phone       text not null,
  interest    text,
  message     text not null,
  source      text default 'website',
  created_at  timestamptz not null default now()
);

-- Enable Row Level Security. The API route writes with the service-role key,
-- which bypasses RLS, so no public insert policy is needed. This keeps the
-- table private (no anonymous reads/writes).
alter table public.enquiries enable row level security;

-- Helpful index for the admin viewing recent enquiries.
create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);
