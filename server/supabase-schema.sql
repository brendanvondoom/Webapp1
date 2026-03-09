-- Run this in the Supabase SQL Editor (Dashboard > SQL Editor) to create tables.

create table if not exists public.floor_plans (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  image_url text not null,
  width int,
  height int,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.pins (
  id uuid primary key default gen_random_uuid(),
  floor_plan_id uuid not null references public.floor_plans(id) on delete cascade,
  type text not null default 'watch' check (type in ('urgent', 'watch')),
  x float not null default 0,
  y float not null default 0,
  note text default '',
  image_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists pins_floor_plan_id_idx on public.pins(floor_plan_id);

-- Optional: enable RLS and allow service role full access (service role bypasses RLS by default)
alter table public.floor_plans enable row level security;
alter table public.pins enable row level security;
