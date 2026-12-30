-- BELORA — schéma PostgreSQL (Supabase)
create extension if not exists pgcrypto;
create table if not exists public.categories(id uuid primary key default gen_random_uuid(),name text unique not null,slug text unique not null,created_at timestamptz default now());
create table if not exists public.products(id uuid primary key default gen_random_uuid(),slug text unique not null,name text not null,category text not null,description text default '',price numeric(10,2) not null,compare_at_price numeric(10,2),stock int not null default 0,badge text,image_url text,featured boolean default true,created_at timestamptz default now());
create table if not exists public.orders(id uuid primary key default gen_random_uuid(),customer_name text not null,phone text not null,city text not null,address text,notes text,subtotal numeric(10,2) not null,shipping numeric(10,2) not null default 0,total numeric(10,2) not null,user_id uuid,status text not null default 'nouvelle',created_at timestamptz default now());
create table if not exists public.order_items(id uuid primary key default gen_random_uuid(),order_id uuid references public.orders(id) on delete cascade,product_id uuid references public.products(id) on delete set null,product_name text not null,unit_price numeric(10,2) not null,qty int not null,created_at timestamptz default now());
create table if not exists public.profiles(id uuid primary key,role text not null default 'customer',created_at timestamptz default now());
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.profiles enable row level security;
-- Lecture publique du catalogue
create policy "catalogue public" on public.products for select using (true);
create policy "categories publiques" on public.categories for select using (true);
-- Les commandes clients passent par l'API serveur avec la clé service_role (jamais exposée au navigateur).

-- ===== Comptes clients (Google + email) =====
-- Migration sûre si le schéma a déjà été lancé avant l'ajout des comptes clients.
alter table public.orders add column if not exists user_id uuid references auth.users(id) on delete set null;
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists full_name text;
alter table public.profiles alter column role set default 'customer';
-- Profil créé automatiquement à chaque inscription (Google ou email), rôle 'customer'.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id,email,full_name,role)
  values (new.id,new.email,coalesce(new.raw_user_meta_data->>'full_name',new.raw_user_meta_data->>'name'),'customer')
  on conflict (id) do update set email=excluded.email,full_name=coalesce(excluded.full_name,public.profiles.full_name);
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
-- Seul un profil role='admin' gère la boutique. Un client connecté ne voit que ses données.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.profiles where id=auth.uid() and role='admin');
$$;
drop policy if exists "admin produits" on public.products;
drop policy if exists "admin categories" on public.categories;
drop policy if exists "admin commandes" on public.orders;
drop policy if exists "admin lignes" on public.order_items;
drop policy if exists "admin profils" on public.profiles;
create policy "admin produits" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin categories" on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin commandes" on public.orders for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "client voit ses commandes" on public.orders for select to authenticated using (user_id=auth.uid());
create policy "admin lignes" on public.order_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "client voit ses lignes" on public.order_items for select to authenticated
  using (exists(select 1 from public.orders o where o.id=order_id and o.user_id=auth.uid()));
create policy "admin profils" on public.profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "client voit son profil" on public.profiles for select to authenticated using (id=auth.uid());
create policy "client modifie son profil" on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid() and role='customer');
-- Après avoir créé TON compte admin (Authentication → Users), passe-le admin une fois :
--   update public.profiles set role='admin' where email='TON-EMAIL';

-- ===== Newsletter (footer) =====
create table if not exists public.newsletter(id uuid primary key default gen_random_uuid(),email text unique not null,created_at timestamptz default now());
alter table public.newsletter enable row level security;
drop policy if exists "newsletter inscription" on public.newsletter;
create policy "newsletter inscription" on public.newsletter for insert to anon, authenticated with check (true);
drop policy if exists "admin newsletter" on public.newsletter;
create policy "admin newsletter" on public.newsletter for select to authenticated using (public.is_admin());

-- Droits Data API (tables créées en SQL : les policies RLS ne suffisent pas sans GRANT)
grant select on public.products, public.categories to anon, authenticated;
grant select, insert, update, delete on public.products, public.categories, public.orders, public.order_items, public.profiles to authenticated;
grant insert on public.newsletter to anon, authenticated;
grant select on public.newsletter to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ===== Images produits (Supabase Storage) =====
-- Bucket public : les photos sont visibles par les visiteurs,
-- mais seul un admin peut envoyer/modifier/supprimer une image.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp','image/gif','image/avif'])
on conflict (id) do update set public=true,file_size_limit=5242880,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists "product images public read" on storage.objects;
create policy "product images public read" on storage.objects
  for select to anon, authenticated using (bucket_id='product-images');
drop policy if exists "product images admin insert" on storage.objects;
create policy "product images admin insert" on storage.objects
  for insert to authenticated with check (bucket_id='product-images' and public.is_admin());
drop policy if exists "product images admin update" on storage.objects;
create policy "product images admin update" on storage.objects
  for update to authenticated using (bucket_id='product-images' and public.is_admin())
  with check (bucket_id='product-images' and public.is_admin());
drop policy if exists "product images admin delete" on storage.objects;
create policy "product images admin delete" on storage.objects
  for delete to authenticated using (bucket_id='product-images' and public.is_admin());
