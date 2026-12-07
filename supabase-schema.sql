-- ============================================================================
-- OSMOCHEESE — OCEAN BLUE DIGITAL STORE
-- Supabase Database Schema & Row Level Security (RLS)
-- Jalankan SQL ini pada menu SQL Editor di dashboard Supabase Anda.
-- ============================================================================

create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null,
  description text not null,
  price numeric not null default 0,
  duration text not null default '1 Bulan',
  variants jsonb not null default '[]'::jsonb,
  image text default '',
  available boolean not null default true,
  best_seller boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id text primary key,
  name text not null,
  product text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Aktifkan Row Level Security (RLS)
alter table public.products enable row level security;
alter table public.testimonials enable row level security;

-- Pengunjung website dapat membaca katalog produk & testimoni
create policy "Public can read products"
  on public.products for select
  using (true);

create policy "Public can read testimonials"
  on public.testimonials for select
  using (true);

-- Hanya Administrator yang sudah login (authenticated) yang dapat mengubah data
create policy "Authenticated admin can insert products"
  on public.products for insert
  to authenticated
  with check (true);

create policy "Authenticated admin can update products"
  on public.products for update
  to authenticated
  using (true);

create policy "Authenticated admin can delete products"
  on public.products for delete
  to authenticated
  using (true);

create policy "Authenticated admin can manage testimonials"
  on public.testimonials for all
  to authenticated
  using (true);
