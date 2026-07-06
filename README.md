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
