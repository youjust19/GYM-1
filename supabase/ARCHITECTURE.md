# AXXORA Backend Architecture

This document is the north-star reference for how the AXXORA Digital
Ecosystem's Supabase backend is organized. It captures the full long-term
module catalog and records which parts are actually implemented today vs.
planned for later phases.

## Architecture decision: Postgres schema-per-module

Rather than one flat `public` schema, the database is organized into
domain-driven Postgres schemas — one per business module. Benefits:

- Clear ownership boundaries per domain (Identity, CRM, Training, Finance…)
- Cleaner RLS policy scoping and easier auditing
- Straightforward path from a single flagship club to a multi-tenant,
  multi-franchise SaaS platform
- Each module's migration file is self-contained and independently reviewable

**Trade-off / manual step required:** Postgres schemas are not exposed to
Supabase's REST API (PostgREST) by default — only `public` and
`graphql_public` are exposed out of the box. For every custom schema used by
the app (`identity`, `organization`, `membership`, and future ones), you must
add it under **Supabase Dashboard → Settings → API → "Exposed schemas"**
(comma-separated list). This is a one-time manual step per schema; there is
no way to do it via SQL migration or the anon/publishable key, so an agent
cannot perform it on your behalf.

The app queries a non-`public` schema per-request via
`supabase.schema('identity').from('profiles')` (supabase-js `.schema()`),
rather than spinning up a separate client per schema.

## Full module catalog (roadmap)

| # | Module | Status |
|---|---|---|
| 1 | **Identity** — auth.users, profiles, roles, permissions, role_permissions, user_roles, api_keys, login_history | ✅ Implemented (`0002_identity_organization_membership.sql`) |
| 2 | **Organization** — organizations, clubs, club_settings, club_locations, departments, staff, staff_designations, working_hours, holiday_calendar | ✅ Implemented |
| 3 | **CRM** — leads, lead_sources, enquiries, consultations, followups, sales_pipeline | 📋 Planned |
| 4 | **Member** — members, member_profiles, medical_history, emergency_contacts, waivers, consent_forms | 📋 Planned (`identity.profiles` stands in as the member identity for now) |
| 5 | **Membership** — membership_plans, member_memberships, freeze, upgrade, history, renewals, referrals | ✅ Implemented |
| 6 | **Trainer** — trainer_certifications, availability, schedule, performance, reviews | 📋 Planned |
| 7 | **Training** — exercise_library, workout_templates, training_programs, member_workouts, class_sessions | 📋 Planned |
| 8 | **Nutrition** — nutrition_plans, meals, recipes, food_logs, macro_targets | 📋 Planned |
| 9 | **Recovery** — recovery_services, rooms, sessions, bookings (cryo/HBOT/red light/massage) | 📋 Planned |
| 10 | **Health & Longevity** — body_assessments, blood_reports, vitals, hrv, biological_age, wearables | 📋 Planned |
| 11 | **Attendance** — member_attendance, staff_attendance, attendance_devices/logs | 📋 Planned |
| 12 | **Finance** — invoices, payments, payment_methods, refunds, wallet, subscriptions, taxes | 📋 Planned |
| 13 | **Payroll** — employees, salary_structure, payroll, payslips, commissions | 📋 Planned |
| 14 | **Expense** — expense_categories, vendors, purchase_orders, approvals | 📋 Planned |
| 15 | **Inventory** — products, stock, stock_movements, suppliers | 📋 Planned |
| 16 | **Equipment** — gym_equipment, maintenance_logs, warranty, breakdown_reports | 📋 Planned |
| 17 | **CMS** — pages, sections, hero_banners, media_library, blogs, testimonials, faqs | 📋 Planned |
| 18 | **Community** — groups, forums, posts, badges, leaderboards | 📋 Planned |
| 19 | **Notification** — notifications, templates, email/sms/push/whatsapp queues | 📋 Planned |
| 20 | **Booking** — trainer/room/class/equipment/consultation bookings | 📋 Planned |
| 21 | **AI** — ai_chat_history, ai_workout, ai_nutrition, ai_recommendations | 📋 Planned |
| 22 | **Analytics** — daily/monthly metrics, club/trainer/member KPIs, materialized views | 📋 Planned |
| 23 | **Franchise** — franchise, franchise_locations, franchise_leads, franchise_roi | 📋 Planned |
| 24 | **Audit** — audit_logs, system_logs, activity_logs, security_logs | 📋 Planned |
| 25 | **Integration** — webhooks, third_party_tokens, sync_history (Razorpay, WhatsApp, wearables…) | 📋 Planned |

## What Phase 1.5 actually built

### `identity` schema
- `profiles` — one row per `auth.users` entry; carries `primary_role` for
  quick checks (`admin` / `manager` / `trainer` / `front_desk` / `member`)
- `roles`, `permissions`, `role_permissions` — fine-grained permission
  catalog, seeded with a baseline set (`members.manage`, `payments.view`,
  `cms.manage`, etc.)
- `user_roles` — many-to-many, club-scoped role assignments (supports
  multiple admins, multiple trainers, per-club managers)
- `api_keys`, `login_history` — scaffolded for future admin-facing security
  features
- Helper functions `identity.has_role()` / `identity.has_permission()` used
  throughout RLS policies
- Devices/sessions are **not** duplicated here — Supabase Auth already
  manages these natively (`auth.sessions`, `auth.refresh_tokens`)

### `organization` schema
- `organizations` → `clubs` → locations/departments/staff/working
  hours/holiday calendar — supports multi-branch and multi-franchise from
  day one

### `membership` schema
- `membership_plans` (+ features/discounts) → `member_memberships` (+
  freeze/upgrade/history/extensions/renewals) → `referrals`

All tables have RLS enabled: members can only see their own rows; staff
access is gated by `identity.has_role()` / `identity.has_permission()`.

## Setup checklist for this phase

1. Run `supabase/migrations/0002_identity_organization_membership.sql` in
   the Supabase SQL editor (skip `0001` — it's superseded, see its header).
2. In Supabase Dashboard → Settings → API → **Exposed schemas**, add:
   `identity, organization, membership` (alongside the default `public`).
3. Optionally regenerate accurate TypeScript types once you start building
   features against `organization.*` / `membership.*` tables:
   ```bash
   npx supabase gen types typescript --schema identity,organization,membership --project-id <ref> > src/lib/supabase/types.ts
   ```
   (`src/lib/supabase/types.ts` currently hand-types `identity.profiles` only
   — the tables actually consumed by app code today — and leaves
   `organization`/`membership` loosely typed until a feature needs them.)

## Future modules

Each subsequent module (CRM, Training, Nutrition, Recovery, Finance, CMS,
Analytics…) should land as its own `NNNN_<module>.sql` migration following
the same pattern: a dedicated schema, RLS on every table, access gated
through `identity.has_role()` / `identity.has_permission()`, and a
corresponding entry in this document moved from 📋 Planned to ✅ Implemented.
