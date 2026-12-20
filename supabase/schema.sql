-- TypeFlux Lifetime License Schema (Supabase / PostgreSQL)
-- Run this in Supabase Dashboard -> SQL Editor

create table if not exists public.licenses (
  id uuid primary key default gen_random_uuid(),
  license_key text not null unique,
  email text not null,
  razorpay_payment_id text unique,
  amount_inr integer not null default 99,
  plan text not null default 'lifetime',
  status text not null default 'active' check (status in ('active', 'revoked')),
  device_id text,
  activated_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_licenses_key on public.licenses (license_key);
create index if not exists idx_licenses_email on public.licenses (email);

-- Enable Row Level Security (block all direct anon access; Edge Functions use service_role)
alter table public.licenses enable row level security;
