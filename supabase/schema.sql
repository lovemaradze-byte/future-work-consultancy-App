-- Run this whole file once in your Supabase project's SQL Editor
-- (Dashboard -> SQL Editor -> New query -> paste -> Run).

-- ─────────────────────────────────────────────────────────────────────────
-- Tables
-- ─────────────────────────────────────────────────────────────────────────

-- One row per signed-up user (provider or client).
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('provider', 'client')),
  full_name text not null,
  phone text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Extra data for users whose role is 'provider'. 1:1 with profiles.
create table if not exists public.provider_profiles (
  id uuid primary key references public.profiles (id) on delete cascade,
  category text not null,
  skills text,
  bio text,
  city text not null,
  area text,
  whatsapp text,
  photo_url text,
  years_experience smallint,
  rate_info text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists provider_profiles_category_idx on public.provider_profiles (category);
create index if not exists provider_profiles_city_idx on public.provider_profiles (city);
create index if not exists provider_profiles_published_idx on public.provider_profiles (is_published);

-- ─────────────────────────────────────────────────────────────────────────
-- Keep updated_at current
-- ─────────────────────────────────────────────────────────────────────────

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists set_provider_profiles_updated_at on public.provider_profiles;
create trigger set_provider_profiles_updated_at
  before update on public.provider_profiles
  for each row execute function public.set_updated_at();

-- ─────────────────────────────────────────────────────────────────────────
-- Row Level Security
-- ─────────────────────────────────────────────────────────────────────────

alter table public.profiles enable row level security;
alter table public.provider_profiles enable row level security;

-- profiles: everyone can read the name/phone of a published provider
-- (that's the point of the directory); anyone can read/write only their own row.
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_select_published_providers" on public.profiles;
create policy "profiles_select_published_providers"
  on public.profiles for select
  using (
    role = 'provider'
    and exists (
      select 1 from public.provider_profiles pp
      where pp.id = profiles.id and pp.is_published = true
    )
  );

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

-- provider_profiles: published rows are public; owners can always manage their own.
drop policy if exists "provider_profiles_select_published" on public.provider_profiles;
create policy "provider_profiles_select_published"
  on public.provider_profiles for select
  using (is_published = true);

drop policy if exists "provider_profiles_select_own" on public.provider_profiles;
create policy "provider_profiles_select_own"
  on public.provider_profiles for select
  using (auth.uid() = id);

drop policy if exists "provider_profiles_insert_own" on public.provider_profiles;
create policy "provider_profiles_insert_own"
  on public.provider_profiles for insert
  with check (auth.uid() = id);

drop policy if exists "provider_profiles_update_own" on public.provider_profiles;
create policy "provider_profiles_update_own"
  on public.provider_profiles for update
  using (auth.uid() = id);

drop policy if exists "provider_profiles_delete_own" on public.provider_profiles;
create policy "provider_profiles_delete_own"
  on public.provider_profiles for delete
  using (auth.uid() = id);

-- ─────────────────────────────────────────────────────────────────────────
-- Table grants
--
-- Row Level Security policies above decide which *rows* a role can see or
-- change, but Postgres still requires a table-level grant before RLS is even
-- consulted. Some projects' `public` schema already grants this by default;
-- run it anyway (it's idempotent) if you hit "permission denied for table...".
-- ─────────────────────────────────────────────────────────────────────────

grant usage on schema public to anon, authenticated;

grant select, insert, update on public.profiles to authenticated;
grant select on public.profiles to anon;

grant select, insert, update, delete on public.provider_profiles to authenticated;
grant select on public.provider_profiles to anon;

-- ─────────────────────────────────────────────────────────────────────────
-- Storage: profile photos
-- ─────────────────────────────────────────────────────────────────────────

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

drop policy if exists "avatars_public_read" on storage.objects;
create policy "avatars_public_read"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "avatars_owner_write" on storage.objects;
create policy "avatars_owner_write"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "avatars_owner_update" on storage.objects;
create policy "avatars_owner_update"
  on storage.objects for update
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "avatars_owner_delete" on storage.objects;
create policy "avatars_owner_delete"
  on storage.objects for delete
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
