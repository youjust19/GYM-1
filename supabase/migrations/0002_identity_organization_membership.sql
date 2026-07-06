-- AXXORA Digital Ecosystem — Phase 1.5: Multi-schema enterprise architecture
-- Modules implemented here: Identity, Organization, Membership.
-- See supabase/ARCHITECTURE.md for the full 25-module roadmap and rationale.
--
-- IMPORTANT — before running this file:
--   1. Run it in the Supabase SQL editor (or `supabase db push`). Skip
--      0001_init_auth_rbac.sql — it's superseded and was never applied.
--   2. In Supabase Dashboard → Settings → API → "Exposed schemas", add:
--        identity, organization, membership
--      (comma-separated, alongside the default `public`). Without this,
--      supabase-js `.schema(...)` calls fail with a "schema must be one of
--      the following" error — this step cannot be done via SQL/anon key.

-- ============================================================
-- SCHEMAS
-- ============================================================
create schema if not exists identity;
create schema if not exists organization;
create schema if not exists membership;

grant usage on schema identity, organization, membership to anon, authenticated, service_role;

-- ============================================================
-- IDENTITY MODULE
-- ============================================================

create type identity.app_role as enum ('admin', 'manager', 'trainer', 'front_desk', 'member');

create table identity.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  avatar_url text,
  phone text,
  primary_role identity.app_role not null default 'member',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table identity.roles (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  label text not null,
  description text,
  created_at timestamptz not null default now()
);

create table identity.permissions (
  id uuid primary key default gen_random_uuid(),
  key text unique not null, -- e.g. 'members.manage', 'payments.view'
  description text,
  created_at timestamptz not null default now()
);

create table identity.role_permissions (
  role_id uuid not null references identity.roles (id) on delete cascade,
  permission_id uuid not null references identity.permissions (id) on delete cascade,
  primary key (role_id, permission_id)
);

-- club_id references organization.clubs, added once that table exists below.
create table identity.user_roles (
  user_id uuid not null references auth.users (id) on delete cascade,
  role_id uuid not null references identity.roles (id) on delete cascade,
  club_id uuid,
  created_at timestamptz not null default now(),
  primary key (user_id, role_id, club_id)
);

create table identity.api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  hashed_key text not null,
  last_used_at timestamptz,
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);

create table identity.login_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  ip text,
  user_agent text,
  success boolean not null default true,
  created_at timestamptz not null default now()
);

-- NOTE: devices/sessions are handled natively by Supabase Auth
-- (auth.sessions, auth.refresh_tokens) — no custom tables needed.

-- Helper functions used throughout RLS policies ---------------------------
create or replace function identity.has_role(p_user_id uuid, p_role_key text, p_club_id uuid default null)
returns boolean
language sql
security definer
set search_path = identity, public
stable
as $$
  select exists (
    select 1
    from identity.user_roles ur
    join identity.roles r on r.id = ur.role_id
    where ur.user_id = p_user_id
      and r.key = p_role_key
      and (p_club_id is null or ur.club_id = p_club_id)
  )
  or exists (
    select 1 from identity.profiles p
    where p.id = p_user_id and p.primary_role::text = p_role_key
  );
$$;

create or replace function identity.has_permission(p_user_id uuid, p_permission_key text, p_club_id uuid default null)
returns boolean
language sql
security definer
set search_path = identity, public
stable
as $$
  select exists (
    select 1
    from identity.user_roles ur
    join identity.role_permissions rp on rp.role_id = ur.role_id
    join identity.permissions perm on perm.id = rp.permission_id
    where ur.user_id = p_user_id
      and perm.key = p_permission_key
      and (p_club_id is null or ur.club_id = p_club_id)
  )
  or exists (
    -- Fall back to the profile's primary_role having an admin-equivalent
    -- blanket grant, so a lone admin works before user_roles is populated.
    select 1 from identity.profiles p
    where p.id = p_user_id and p.primary_role = 'admin'
  );
$$;

-- RLS ----------------------------------------------------------------------
alter table identity.profiles enable row level security;
alter table identity.roles enable row level security;
alter table identity.permissions enable row level security;
alter table identity.role_permissions enable row level security;
alter table identity.user_roles enable row level security;
alter table identity.api_keys enable row level security;
alter table identity.login_history enable row level security;

create policy "profiles: self select" on identity.profiles for select using (auth.uid() = id);
create policy "profiles: self update (role locked)" on identity.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id and primary_role = (select primary_role from identity.profiles where id = auth.uid()));
create policy "profiles: admin select all" on identity.profiles for select using (identity.has_role(auth.uid(), 'admin'));
create policy "profiles: admin update all" on identity.profiles for update using (identity.has_role(auth.uid(), 'admin'));

create policy "roles: readable by authenticated" on identity.roles for select using (auth.role() = 'authenticated');
create policy "roles: admin manage" on identity.roles for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "permissions: readable by authenticated" on identity.permissions for select using (auth.role() = 'authenticated');
create policy "permissions: admin manage" on identity.permissions for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "role_permissions: readable by authenticated" on identity.role_permissions for select using (auth.role() = 'authenticated');
create policy "role_permissions: admin manage" on identity.role_permissions for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "user_roles: self select" on identity.user_roles for select using (auth.uid() = user_id);
create policy "user_roles: admin manage" on identity.user_roles for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "api_keys: self manage" on identity.api_keys for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "login_history: self select" on identity.login_history for select using (auth.uid() = user_id);
create policy "login_history: admin select" on identity.login_history for select using (identity.has_role(auth.uid(), 'admin'));
create policy "login_history: self insert" on identity.login_history for insert with check (auth.uid() = user_id);

-- Auto-provision profile row on new auth.users insert.
create or replace function identity.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = identity, public
as $$
begin
  insert into identity.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'avatar_url');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure identity.handle_new_user();

create or replace function identity.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on identity.profiles
  for each row execute procedure identity.set_updated_at();

-- Seed baseline roles + permission catalog --------------------------------
insert into identity.roles (key, label, description) values
  ('admin', 'Admin', 'Full ERP/CRM/HRMS/CMS access'),
  ('manager', 'Club Manager', 'Club-scoped operational management'),
  ('trainer', 'Trainer', 'Assigned member training & schedule'),
  ('front_desk', 'Front Desk', 'Check-in, walk-ins, basic CRM'),
  ('member', 'Member', 'Self-service member portal access')
on conflict (key) do nothing;

insert into identity.permissions (key, description) values
  ('members.manage', 'Create, edit, suspend, and renew members'),
  ('payments.manage', 'Record and refund payments'),
  ('payments.view', 'View payment history and reports'),
  ('payroll.manage', 'Run payroll and manage payslips'),
  ('cms.manage', 'Edit public website content'),
  ('blog.publish', 'Approve and publish blog posts'),
  ('reports.view', 'View business reports and analytics'),
  ('org.manage', 'Manage clubs, staff, and departments')
on conflict (key) do nothing;

insert into identity.role_permissions (role_id, permission_id)
select r.id, p.id from identity.roles r, identity.permissions p
where r.key = 'admin'
on conflict do nothing;

insert into identity.role_permissions (role_id, permission_id)
select r.id, p.id from identity.roles r
join identity.permissions p on p.key in ('members.manage', 'payments.view', 'reports.view', 'org.manage')
where r.key = 'manager'
on conflict do nothing;

-- ============================================================
-- ORGANIZATION MODULE
-- ============================================================

create table organization.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  legal_name text,
  gstin text,
  created_at timestamptz not null default now()
);

create table organization.clubs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organization.organizations (id) on delete cascade,
  name text not null,
  slug text unique not null,
  timezone text not null default 'Asia/Kolkata',
  created_at timestamptz not null default now()
);

-- Now that clubs exists, wire the deferred FK from identity.user_roles.
alter table identity.user_roles
  add constraint user_roles_club_id_fkey foreign key (club_id) references organization.clubs (id) on delete cascade;

create table organization.club_settings (
  club_id uuid primary key references organization.clubs (id) on delete cascade,
  settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table organization.club_locations (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references organization.clubs (id) on delete cascade,
  address_line1 text,
  address_line2 text,
  city text,
  state text,
  country text,
  postal_code text,
  lat double precision,
  lng double precision
);

create table organization.departments (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references organization.clubs (id) on delete cascade,
  name text not null
);

create table organization.staff_designations (
  id uuid primary key default gen_random_uuid(),
  club_id uuid references organization.clubs (id) on delete cascade,
  title text not null
);

create table organization.staff (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references identity.profiles (id) on delete cascade,
  club_id uuid not null references organization.clubs (id) on delete cascade,
  department_id uuid references organization.departments (id) on delete set null,
  designation_id uuid references organization.staff_designations (id) on delete set null,
  employment_type text not null default 'full_time',
  status text not null default 'active',
  joined_at date not null default current_date,
  unique (profile_id, club_id)
);

create table organization.working_hours (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references organization.clubs (id) on delete cascade,
  day_of_week smallint not null check (day_of_week between 0 and 6),
  open_time time,
  close_time time,
  is_closed boolean not null default false
);

create table organization.holiday_calendar (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references organization.clubs (id) on delete cascade,
  date date not null,
  name text not null
);

-- RLS: club-scoped access for staff/managers, admin sees everything.
alter table organization.organizations enable row level security;
alter table organization.clubs enable row level security;
alter table organization.club_settings enable row level security;
alter table organization.club_locations enable row level security;
alter table organization.departments enable row level security;
alter table organization.staff_designations enable row level security;
alter table organization.staff enable row level security;
alter table organization.working_hours enable row level security;
alter table organization.holiday_calendar enable row level security;

create policy "organizations: readable by authenticated" on organization.organizations for select using (auth.role() = 'authenticated');
create policy "organizations: admin manage" on organization.organizations for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "clubs: readable by authenticated" on organization.clubs for select using (auth.role() = 'authenticated');
create policy "clubs: admin manage" on organization.clubs for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "club_settings: club staff read" on organization.club_settings for select
  using (identity.has_role(auth.uid(), 'admin') or identity.has_role(auth.uid(), 'manager', club_id));
create policy "club_settings: admin manage" on organization.club_settings for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "club_locations: readable by authenticated" on organization.club_locations for select using (auth.role() = 'authenticated');
create policy "club_locations: admin manage" on organization.club_locations for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "departments: readable by authenticated" on organization.departments for select using (auth.role() = 'authenticated');
create policy "departments: admin manage" on organization.departments for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "staff_designations: readable by authenticated" on organization.staff_designations for select using (auth.role() = 'authenticated');
create policy "staff_designations: admin manage" on organization.staff_designations for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "staff: self select" on organization.staff for select using (auth.uid() = profile_id);
create policy "staff: manager select club" on organization.staff for select using (identity.has_role(auth.uid(), 'manager', club_id));
create policy "staff: admin manage" on organization.staff for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "working_hours: readable by authenticated" on organization.working_hours for select using (auth.role() = 'authenticated');
create policy "working_hours: admin manage" on organization.working_hours for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create policy "holiday_calendar: readable by authenticated" on organization.holiday_calendar for select using (auth.role() = 'authenticated');
create policy "holiday_calendar: admin manage" on organization.holiday_calendar for all
  using (identity.has_role(auth.uid(), 'admin')) with check (identity.has_role(auth.uid(), 'admin'));

create trigger club_settings_set_updated_at
  before update on organization.club_settings
  for each row execute procedure identity.set_updated_at();

-- ============================================================
-- MEMBERSHIP MODULE
-- ============================================================

create type membership.billing_period as enum ('monthly', 'quarterly', 'half_yearly', 'yearly', 'one_time');
create type membership.membership_status as enum ('active', 'frozen', 'expired', 'cancelled', 'pending');
create type membership.referral_status as enum ('pending', 'joined', 'rewarded');

create table membership.membership_plans (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references organization.clubs (id) on delete cascade,
  name text not null,
  description text,
  price numeric(10, 2) not null,
  billing_period membership.billing_period not null default 'yearly',
  duration_days integer not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table membership.membership_features (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references membership.membership_plans (id) on delete cascade,
  feature text not null
);

create table membership.membership_discounts (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid references membership.membership_plans (id) on delete cascade,
  code text unique not null,
  percent_off numeric(5, 2),
  flat_off numeric(10, 2),
  valid_from timestamptz not null default now(),
  valid_to timestamptz,
  max_redemptions integer,
  times_redeemed integer not null default 0
);

create table membership.member_memberships (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references identity.profiles (id) on delete cascade,
  plan_id uuid not null references membership.membership_plans (id),
  club_id uuid not null references organization.clubs (id),
  status membership.membership_status not null default 'pending',
  start_date date not null,
  end_date date not null,
  auto_renew boolean not null default false,
  created_at timestamptz not null default now()
);

create table membership.membership_freeze (
  id uuid primary key default gen_random_uuid(),
  member_membership_id uuid not null references membership.member_memberships (id) on delete cascade,
  freeze_start date not null,
  freeze_end date not null,
  reason text,
  created_at timestamptz not null default now()
);

create table membership.membership_upgrade (
  id uuid primary key default gen_random_uuid(),
  member_membership_id uuid not null references membership.member_memberships (id) on delete cascade,
  from_plan_id uuid references membership.membership_plans (id),
  to_plan_id uuid references membership.membership_plans (id),
  upgraded_at timestamptz not null default now(),
  prorated_amount numeric(10, 2)
);

create table membership.membership_history (
  id uuid primary key default gen_random_uuid(),
  member_membership_id uuid not null references membership.member_memberships (id) on delete cascade,
  event_type text not null,
  event_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table membership.membership_extensions (
  id uuid primary key default gen_random_uuid(),
  member_membership_id uuid not null references membership.member_memberships (id) on delete cascade,
  extended_days integer not null,
  reason text,
  created_at timestamptz not null default now()
);

create table membership.renewals (
  id uuid primary key default gen_random_uuid(),
  member_membership_id uuid not null references membership.member_memberships (id) on delete cascade,
  renewed_at timestamptz not null default now(),
  previous_end_date date not null,
  new_end_date date not null,
  amount numeric(10, 2)
);

create table membership.referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references identity.profiles (id) on delete cascade,
  referred_email text not null,
  referred_member_id uuid references identity.profiles (id) on delete set null,
  status membership.referral_status not null default 'pending',
  created_at timestamptz not null default now()
);

-- RLS ------------------------------------------------------------------
alter table membership.membership_plans enable row level security;
alter table membership.membership_features enable row level security;
alter table membership.membership_discounts enable row level security;
alter table membership.member_memberships enable row level security;
alter table membership.membership_freeze enable row level security;
alter table membership.membership_upgrade enable row level security;
alter table membership.membership_history enable row level security;
alter table membership.membership_extensions enable row level security;
alter table membership.renewals enable row level security;
alter table membership.referrals enable row level security;

create policy "membership_plans: readable by authenticated" on membership.membership_plans for select using (auth.role() = 'authenticated');
create policy "membership_plans: admin manage" on membership.membership_plans for all
  using (identity.has_permission(auth.uid(), 'members.manage')) with check (identity.has_permission(auth.uid(), 'members.manage'));

create policy "membership_features: readable by authenticated" on membership.membership_features for select using (auth.role() = 'authenticated');
create policy "membership_features: admin manage" on membership.membership_features for all
  using (identity.has_permission(auth.uid(), 'members.manage')) with check (identity.has_permission(auth.uid(), 'members.manage'));

create policy "membership_discounts: readable by authenticated" on membership.membership_discounts for select using (auth.role() = 'authenticated');
create policy "membership_discounts: admin manage" on membership.membership_discounts for all
  using (identity.has_permission(auth.uid(), 'members.manage')) with check (identity.has_permission(auth.uid(), 'members.manage'));

create policy "member_memberships: self select" on membership.member_memberships for select using (auth.uid() = member_id);
create policy "member_memberships: admin manage" on membership.member_memberships for all
  using (identity.has_permission(auth.uid(), 'members.manage')) with check (identity.has_permission(auth.uid(), 'members.manage'));

create policy "membership_freeze: self select" on membership.membership_freeze for select
  using (exists (select 1 from membership.member_memberships mm where mm.id = member_membership_id and mm.member_id = auth.uid()));
create policy "membership_freeze: admin manage" on membership.membership_freeze for all
  using (identity.has_permission(auth.uid(), 'members.manage')) with check (identity.has_permission(auth.uid(), 'members.manage'));

create policy "membership_upgrade: self select" on membership.membership_upgrade for select
  using (exists (select 1 from membership.member_memberships mm where mm.id = member_membership_id and mm.member_id = auth.uid()));
create policy "membership_upgrade: admin manage" on membership.membership_upgrade for all
  using (identity.has_permission(auth.uid(), 'members.manage')) with check (identity.has_permission(auth.uid(), 'members.manage'));

create policy "membership_history: self select" on membership.membership_history for select
  using (exists (select 1 from membership.member_memberships mm where mm.id = member_membership_id and mm.member_id = auth.uid()));
create policy "membership_history: admin manage" on membership.membership_history for all
  using (identity.has_permission(auth.uid(), 'members.manage')) with check (identity.has_permission(auth.uid(), 'members.manage'));

create policy "membership_extensions: self select" on membership.membership_extensions for select
  using (exists (select 1 from membership.member_memberships mm where mm.id = member_membership_id and mm.member_id = auth.uid()));
create policy "membership_extensions: admin manage" on membership.membership_extensions for all
  using (identity.has_permission(auth.uid(), 'members.manage')) with check (identity.has_permission(auth.uid(), 'members.manage'));

create policy "renewals: self select" on membership.renewals for select
  using (exists (select 1 from membership.member_memberships mm where mm.id = member_membership_id and mm.member_id = auth.uid()));
create policy "renewals: admin manage" on membership.renewals for all
  using (identity.has_permission(auth.uid(), 'members.manage')) with check (identity.has_permission(auth.uid(), 'members.manage'));

create policy "referrals: self select" on membership.referrals for select using (auth.uid() = referrer_id);
create policy "referrals: self insert" on membership.referrals for insert with check (auth.uid() = referrer_id);
create policy "referrals: admin manage" on membership.referrals for all
  using (identity.has_permission(auth.uid(), 'members.manage')) with check (identity.has_permission(auth.uid(), 'members.manage'));

-- ============================================================
-- GRANTS (required for PostgREST to reach these schemas at all —
-- RLS then narrows access per-row on top of these table-level grants)
-- ============================================================
grant select, insert, update, delete on all tables in schema identity to anon, authenticated;
grant select, insert, update, delete on all tables in schema organization to anon, authenticated;
grant select, insert, update, delete on all tables in schema membership to anon, authenticated;

alter default privileges in schema identity grant select, insert, update, delete on tables to anon, authenticated;
alter default privileges in schema organization grant select, insert, update, delete on tables to anon, authenticated;
alter default privileges in schema membership grant select, insert, update, delete on tables to anon, authenticated;

grant execute on function identity.has_role(uuid, text, uuid) to anon, authenticated;
grant execute on function identity.has_permission(uuid, text, uuid) to anon, authenticated;
