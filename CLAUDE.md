# CLAUDE.md — Victor Portfolio ("The Practice Room") v2

## Project
Full-stack developer / agentic AI & automation engineer portfolio for Victor Gadiana. v2 is a conversion funnel targeting freelance clients (PH SMEs, ops managers, agency founders) first, recruiters second — not a static bio page. Dark theme, interactive 3D hero scene ("The Practice Room") retained as a signature element. Full spec: `~/Downloads/BUILDPLAN.md`.

## Stack (do not deviate)
- Next.js 15 (App Router) + React 19 + TypeScript (strict)
- Tailwind CSS 3.4
- Framer Motion ^12
- React Three Fiber + @react-three/drei
- Lucide React for icons
- Deploy target: Vercel

Migrated from Vite SPA in v2 Phase 1 — SSR fixes crawler invisibility, enables `/project/[slug]` routes and the Metadata/OG API. Client Components (`'use client'`) required on anything using hooks, framer-motion, or R3F; verify server/client boundary before passing functions as props into client children.

## Sitemap (v2 ships first four; rest is v3)
```
/                       home (funnel)
/work                   all projects, filterable
/project/[slug]         case study per featured project
/discovery              booking page (Cal.com embed)
```

## Design System — "Ember Tempo"
- Base: `#0B0D10` (ink) — html, body, #root, main wrapper
- Text: `#E3E8EC` (mist)
- Accents: ember `#FF4D1C`, amber `#FF9E2C`, gold `#FFD166`
- Heading gradient class `.hero-heading`: `linear-gradient(180deg, #5C6670 0%, #C8D6DE 100%)`, background-clip text
- Discipline accent mapping: dev = ember, music = gold, endurance = `#FF3B3B` (cool red)
- Font: Kanit (Google Fonts, 300–900). Headings font-black uppercase tracking-tight; body font-light/medium
- Buttons: ContactButton = pill, gradient `linear-gradient(123deg, #1A0E08 7%, #FF4D1C 37%, #FF9E2C 72%, #FFD166 100%)`, white 2px outline offset -3px. Ghost buttons = border-2 #E3E8EC pill.
- Fluid type with clamp(); Tailwind default breakpoints, mobile-first
- `overflowX: clip` on main wrapper

## Hard Rules
1. **Phases are sequential and each ends deployable.** Never start Phase N+1 with Phase N broken.
2. **3D is an enhancement, never a dependency.** The site must be fully usable with the R3F canvas removed. Lazy-load the canvas (`React.lazy` + dynamic import). Static fallback image for `prefers-reduced-motion`, WebGL failure, and viewports < 640px (configurable).
3. **Performance budget:** Lighthouse mobile ≥ 85 perf. R3F: `dpr={[1, 1.5]}`, `frameloop="demand"` or pause when hero off-screen (IntersectionObserver), no postprocessing, all geometry from primitives — no GLTF imports.
4. **Accessibility floor:** keyboard-focus visible, nav usable without the 3D scene (regular navbar always present), respect `prefers-reduced-motion` (disable scroll-driven character animation, marquee binding, count-ups → render final state), alt text on all images.
5. **TypeScript strict, no `any`.** Components in `src/components/`, 3D scene in `src/three/`, content in `src/content/profile.ts` — ALL copy/data lives in this one typed file, never hardcoded in components.
6. **Placeholder assets:** where an image is missing, render a labeled gradient placeholder block (ember→amber, with the asset name in small text). Never break layout waiting for assets.
7. Commit at the end of every numbered step with a conventional-commit message.

## Content Source
All text, project data, links, and stats come from typed files in `src/content/` (`profile.ts` plus `Project`, `IndexItem`, `Service`, `Metric`, `Testimonial`, `FAQ` types per BUILDPLAN §7). Items with missing real data get placeholder values prefixed `TODO:` — never fabricated numbers, names, or quotes (BUILDPLAN §4.6, §4.7: real metrics or none, real testimonial or a labeled placeholder).

## What NOT to build
- No metronome scroll bar
- No CMS, no backend, no contact form (mailto link only — booking via Cal.com embed on `/discovery`)
- No cookie banners, no analytics beyond Vercel Analytics + UTM tracking
- No programmatic SEO footer (BUILDPLAN §1: premature at this scale, reads as spammy)
