# The Practice Room

Victor Gadiana's personal portfolio site — a conversion-focused funnel for freelance full-stack dev / agentic AI & automation work, aimed at SMEs, ops managers, and agency founders first, recruiters second. Built around "The Practice Room," an interactive 3D hero scene, under a dark "Ember Tempo" design system.

## Tech Stack

- **Next.js 15** (App Router), **React 19**, **TypeScript** (strict)
- **Tailwind CSS 3.4**
- **Framer Motion** for animation
- **React Three Fiber** + **@react-three/drei** for the 3D hero scene
- **Lucide React** for icons
- Deployed on **Vercel**

## Pages

```
/                   home (funnel)
/work               all projects, filterable
/project/[slug]      case study per featured project
/discovery          booking page (Cal.com embed)
```

## Project Structure

```
app/                 Next.js App Router pages (home, /work, /project/[slug], /discovery)
src/components/      UI components (Hero, Navbar, Projects, CaseStudy, etc.)
src/three/           React Three Fiber hero scene (PracticeRoom.tsx)
src/content/         All copy, project data, links and stats — typed content files
                      (profile.ts is the source of truth; nothing is hardcoded in components)
plans/               Implementation plans for ongoing/known improvements
public/              Static assets (favicon, icons)
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

### Other scripts

```bash
npm run build   # Production build
npm run start   # Serve the production build locally
npm run lint    # ESLint
```

## Design System — "Ember Tempo"

- Dark theme: ink base (`#0B0D10`), mist text (`#E3E8EC`), ember/amber/gold accent gradient
- Font: Kanit — headings bold/black uppercase, body light/medium
- Fluid type via `clamp()`, mobile-first Tailwind breakpoints
- The 3D canvas is an enhancement, never a dependency: it's lazy-loaded and the site is fully usable with it removed, with a static fallback for reduced motion, WebGL failure, or small viewports.

## Notes

- All content (project data, stats, testimonials, FAQs) lives in typed files under `src/content/`, not hardcoded in components — see `src/content/profile.ts`.
- See `plans/README.md` for the status of in-progress improvement plans, and `CLAUDE.md` for the full design-system and build-phase rules this project follows.
