-- ⚠️ SUPERSEDED — do not run this file.
-- The single-schema `public.profiles` design below has been replaced by the
-- multi-schema architecture in `0002_identity_organization_membership.sql`
-- (identity/organization/membership schemas with fine-grained RBAC). This
-- file was never applied to any live project and is kept only for history.
-- See supabase/ARCHITECTURE.md for the current design.

-- AXXORA Digital Ecosystem — Phase 1: Auth & RBAC foundation
-- Apply via the Supabase SQL editor or `supabase db push`.

-- 1. Role enum -----------------------------------------------------------
create type public.app_role as enum ('admin', 'trainer', 'member');

-- 2. Profiles table -------------------------------------------------------
-- One row per auth.users entry. Role drives which portal a user lands on
-- and which RLS policies apply across the rest of the schema.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  avatar_url text,
  phone text,
  role public.app_role not null default 'member',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Users can read/update their own profile. They may NOT change their own
-- role — role changes must go through an admin (or a trusted server action
-- using the service role key).
create policy "profiles: self select"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles: self update (role locked)"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

-- Admins can read and manage every profile.
create policy "profiles: admin select all"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy "profiles: admin update all"
  on public.profiles for update
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- 3. Auto-provision a profile row whenever a new auth.users row is created.
-- New sign-ups default to the 'member' role; promote to 'trainer'/'admin'
-- manually (or via an admin-only server action) after onboarding.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 4. Keep updated_at current on profile edits.
create function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- Phase 2+ will add: members, trainers, memberships, workouts, attendance,
-- payments, payroll, expenses, blogs, recovery_bookings, notifications.
-- Each will follow the same pattern: RLS scoped by `profiles.role` and
-- ownership, service-role bypass only from trusted server-side code.
