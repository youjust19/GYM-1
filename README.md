# AXXORA — "Fitness in My DNA"

Award-winning, cinematic **3D scroll** marketing site for AXXORA, India's first
longevity club. Built as an Apple/Tesla-style scrollytelling experience with
pinned camera moves, a scroll-scrubbed horizontal gallery, and a Three.js
"longevity ecosystem" that assembles itself as you scroll.

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Three.js** + **React Three Fiber** — DNA-helix hero background & the
  exploding/assembling ecosystem orbs in the Longevity Science section
- **GSAP + ScrollTrigger** — pinned sections, scroll-scrub horizontal gallery,
  camera push-through effect
- **Lenis** — buttery smooth scrolling, wired into GSAP's ticker so every
  ScrollTrigger stays perfectly in sync
- **Framer Motion** — micro-interactions, reveal-on-scroll, animated counters

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
```

## Project structure

```
src/
  app/                     # layout.tsx (fonts + Lenis provider), page.tsx, globals.css
  components/
    layout/                # Navbar, Footer
    providers/             # SmoothScrollProvider (Lenis + GSAP ScrollTrigger sync)
    sections/               # One component per spec section (Hero, FutureOfFitness,
                            # AxxoraExperience, LongevityScience, Membership, Results,
                            # ClubTour, Franchise, InvestorStory, FinalCTA)
    three/                  # DNAHelix.tsx, EcosystemOrbs.tsx (R3F scenes)
    ui/                     # Button, Reveal, Counter (shadcn-style primitives)
  data/
    content.ts              # All site copy + placeholder image seeds in one place
```

## Placeholder visuals — swap before launch

The spec calls for cinematic video/photo assets generated via Higgsfield, which
isn't available in this environment. Every image on the site currently comes
from `placeholderImg()` in [`src/data/content.ts`](src/data/content.ts), backed
by [picsum.photos](https://picsum.photos) (deterministic seeded placeholders,
grayscale to match the dark cinematic mood — no broken links).

To go live:
1. Generate real cinematic stills/clips (Higgsfield or otherwise) for each
   `seed` used in `content.ts` (hero, training zones, experience services,
   club tour rooms, etc).
2. Replace `placeholderImg(seed)` calls with real asset URLs, or drop files
   into `public/` and reference them directly.
3. For the Hero's animated background, optionally add a real cinematic clip at
   `public/videos/hero.mp4` and swap the `<DNAHelix />` canvas for a
   `<video autoPlay muted loop playsInline>` element (the R3F DNA helix is a
   GPU-cheap stand-in that already looks great, so this is optional).
4. Update `next.config.ts` `images.remotePatterns` if you host assets on a new
   domain.

## Notes on animation architecture

- `SmoothScrollProvider` initializes Lenis once at the root layout and feeds
  its scroll updates into `gsap.ticker` — every `ScrollTrigger` (pins,
  scrubbed timelines) automatically stays synced to the smooth-scroll position.
- `FutureOfFitness` and `AxxoraExperience` both use `ScrollTrigger` pinning:
  the former pins in place while a background image "pushes in" and headline
  lines fade up; the latter pins and translates a horizontal card track,
  giving the "scroll-scrub through services" effect from the spec.
- `LongevityScience` reads scroll progress via a ref (not React state) inside
  a `useFrame` loop so the 12 ecosystem orbs can lerp from scattered to a
  Fibonacci-sphere "assembled" formation at 60fps without re-rendering React.
- Colors/type follow the brief: Matte Black `#050505`, Neon Green `#39FF14`,
  Charcoal `#121212`, Titanium `#5A5A5A`; display font **Fraunces** (an
  editorial serif standing in for Canela/PP Editorial), body **Inter**, mono
  **JetBrains Mono**.


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## AXXORA Digital Ecosystem — Member/Trainer/Admin Portal (Phase 1)

Section 9 of the spec asks for a full ERP + CRM + HRMS + CMS + blog platform
across three role-based portals. That's a multi-phase build; **Phase 1**
(this commit) delivers the real, working foundation everything else plugs
into:

- Supabase Auth: email/password, Google OAuth (scaffolded, disabled by
  default), forgot/reset password, email verification, "remember me".
- JWT session handling via `@supabase/ssr`, refreshed on every request by
  `src/middleware.ts`.
- Role-Based Access Control: a `profiles.role` column (`admin` / `trainer` /
  `member`) with Postgres RLS policies, auto-provisioned on sign-up.
- Three real, guarded portal shells at `/portal/admin`, `/portal/trainer`,
  `/portal/member` with role-aware sidebar navigation, sign-out, and a live
  dashboard UI (currently mock data — see below).
- Every other nav item (Members, Payroll, CMS, Blog, Recovery Bookings, etc.)
  routes to a "Coming Soon" placeholder rather than a dead link, so the
  portal already feels like one unified app.

### Setup

1. Copy [`.env.local.example`](.env.local.example) to `.env.local` and fill
   in your Supabase project URL + publishable key (Supabase Dashboard →
   Settings → API).
2. Apply the schema: run
   [`supabase/migrations/0001_init_auth_rbac.sql`](supabase/migrations/0001_init_auth_rbac.sql)
   in the Supabase SQL editor (or `supabase db push` if you use the CLI).
3. `npm run dev`, then visit `/signup` to create an account — it lands in
   `profiles.role = 'member'` by default. Promote a user to `trainer` or
   `admin` directly in the Supabase table editor for now (an admin-only
   "manage roles" UI is a Phase 2 item).
4. To enable Google sign-in: turn on the Google provider under Supabase
   Dashboard → Authentication → Providers, then set
   `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED=true` in `.env.local`.

### What's mocked vs. real

| Area | Status |
|---|---|
| Auth (signup/login/logout/forgot/reset/session refresh) | **Real**, backed by Supabase |
| RBAC + route guards (`requireRole`) | **Real** |
| Portal navigation, sidebar, sign-out | **Real** |
| Dashboard KPI numbers, graphs, activity feed | **Mock data** — `TODO(Phase N)` comments mark exactly where to wire live queries |
| Members/Trainers/Payments/Payroll/Expenses/Blog/CMS/Calendar/Attendance/Leave/Recovery pages | **"Coming Soon" placeholders** — routed and navigable, not yet built |
| Two-Factor Auth | Not yet implemented (Supabase MFA/TOTP is the planned approach — Phase 2) |
| Razorpay/Stripe, payroll, PDF/Excel export | Not yet implemented — needs live payment gateway keys before it can be wired |

### Suggested next phases

1. **Phase 2 — Member portal**: real `workouts`, `attendance`, `progress`,
   `memberships`, `recovery_bookings` tables + pages; Supabase MFA enrollment.
2. **Phase 3 — Trainer portal**: `classes`, `sessions`, assigned-member
   workflows, blog drafting.
3. **Phase 4 — Admin ERP/CRM/HRMS**: member management, payroll, expenses,
   reports, admin role-management UI.
4. **Phase 5 — Blog + CMS**: public blog (categories/SEO/comments) and a
   no-code CMS for the marketing site's sections.
5. **Phase 6 — Payments**: Razorpay (India) + Stripe (international)
   checkout, invoices, payment reminders — requires live API keys.

Each phase should add its own `supabase/migrations/000N_*.sql` file following
the RLS pattern established in `0001_init_auth_rbac.sql`.

