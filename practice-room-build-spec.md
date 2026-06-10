# BUILD SPEC — "The Practice Room" Portfolio (Phased)

Read CLAUDE.md first. Execute phases in order. Each phase ends with a working, deployable site.

---

# PHASE 1 — Core Site (no 3D)

## Step 1.1 — Scaffold
Vite + React + TS + Tailwind + Framer Motion + Lucide. Kanit via Google Fonts. Global styles per CLAUDE.md. Create `src/content/profile.ts` with typed interfaces (`Profile`, `Project`, `Service`, `Stat`, `MarqueeItem`) and seed all content from victor-master-profile.md.

## Step 1.2 — Hero (side-by-side layout)
`min-h-screen` grid: `lg:grid-cols-[1.2fr_1fr]`, stacked on mobile.

**Navbar (top, full width):** links About / Work / Music / Contact, anchor scroll. `#E3E8EC`, font-medium uppercase tracking-wider, `text-sm md:text-lg`, hover opacity-70 200ms. `px-6 md:px-10 pt-6 md:pt-8`.

**Left column (text):**
- Eyebrow: `CEBU CITY · PH` — `text-xs tracking-[0.3em]` amber
- h1 line 1: "HI, I'M" — `.hero-heading`, `clamp(2.5rem, 7vw, 6.5rem)`
- h1 line 2: "VICTOR" — `.hero-heading`, `clamp(4.5rem, 13vw, 12rem)`, font-black leading-none
- Subtitle: "Full-stack developer building products end to end — backend, frontend, and everything between." — mist, font-light, uppercase, tracking-wide, max-w-md
- **Stat strip:** `120 BPM · 5:30 /KM · .NET / NEXT.JS` — amber, `tracking-[0.25em]`, `text-[0.65rem] sm:text-xs`
- ContactButton ("Contact Me", mailto link from profile.ts)

**Right column:** `<HeroVisual />` — Phase 1 renders the static fallback: a styled placeholder card (rounded-3xl, subtle ember radial glow, label "3D Practice Room — coming in Phase 2"). Phase 2 swaps in the lazy R3F canvas behind the same interface: `<HeroVisual onObjectSelect={(sectionId) => scrollTo(sectionId)} />`.

**Commit-graph backdrop:** absolutely positioned behind the left column, z-0, opacity ~0.12. A 7×26 CSS grid of 8px rounded squares; each cell randomly assigned one of 4 ember-tone opacities on mount; every 1.2s, 3–5 random cells transition to a new tone (600ms ease). Pure CSS/React — no canvas. Disabled under reduced motion (static grid).

**FadeIn stagger:** navbar (0, y-20), eyebrow (0.1), h1 lines (0.15/0.25, y 40), subtitle (0.35), stat strip (0.45), button (0.55), hero visual (0.6, y 30).

## Step 1.3 — Marquee Section
Two scroll-bound rows exactly as classic spec: offset `(scrollY - sectionTop + innerHeight) * 0.3`, row 1 → right (`translateX(offset - 200)`), row 2 → left (negated). Tiles 420×270, rounded-2xl, object-cover, lazy, gap-3, `willChange: transform`, passive listener. Reduced motion: rows static.
- Row 1 (code, 7 items) and Row 2 (stage & road, 6 items) from `profile.ts` marquee arrays — all placeholders initially (Rule 6).
- Small row labels above each row: `// SHIPPED` and `// LIVED` — `text-xs tracking-[0.3em]` in the row's accent color.

## Step 1.4 — About Section
`min-h-screen`, centered, `px-5 sm:px-8 md:px-10 py-20`.
- Heading "ABOUT ME" — `.hero-heading`, `clamp(3rem, 12vw, 160px)`, FadeIn y 40
- AnimatedText paragraph (character scroll-reveal, opacity 0.2→1, offset `['start 0.8','end 0.2']`):
  > "I'm a computer science graduate from Cebu building full-stack products with .NET and Next.js. When I'm not shipping code, I'm behind the drums with my band or logging miles toward a 70.3. Different disciplines, same obsession: showing up and putting in the reps."
  mist, font-medium, centered, `max-w-[560px]`, `clamp(1rem, 2vw, 1.35rem)`
- **Count-up stats row** (4 items, animate on first viewport entry, ~1.2s ease-out; reduced motion → final values):
  `5+ yrs building` · `4 singles released` · `7 projects shipped` · `70.3 in training`
  Number: font-black `clamp(2rem, 5vw, 3.5rem)` with discipline accent color; label: `text-xs` uppercase tracking-widest mist/60
- ContactButton below. Corner decorations deferred to Phase 2 (the 3D room replaces their job); leave layout hooks.

## Step 1.5 — What I Do Section
White `#FFFFFF`, `rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]`, `px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32`.
Heading "WHAT I DO" — ink, font-black uppercase centered, `clamp(3rem, 12vw, 160px)`, `mb-16 sm:mb-20 md:mb-28`.
5 items (number left `clamp(3rem,10vw,140px)` ink; name font-medium uppercase `clamp(1rem,2.2vw,2.1rem)`; description font-light opacity-60 max-w-2xl; 1px dividers `rgba(11,13,16,0.15)`; `py-8 sm:py-10 md:py-12`; stagger `i*0.1`):
1. **Full-Stack Development** — "End-to-end web applications with .NET 8, Next.js 14, and Supabase — from data model to deployed product, built spec-first and shipped fast."
2. **API & Backend Engineering** — "Robust REST APIs, multi-tenant architectures, payment integrations, and clean EF Core data layers designed to scale beyond the MVP."
3. **DevOps & Cloud** — "Dockerized deployments on Azure and zero-cost cloud setups — CI/CD, monitoring, and infrastructure that doesn't break the budget."
4. **AI-Powered Workflows** — "Claude Code–driven development, LLM-backed bots, and automation pipelines that turn repetitive work into a function call."
5. **Game Development** — "Shipped 3D mobile games in Godot — gameplay systems, level design, and Android releases validated with real players."

## Step 1.6 — Projects Section (interactive cards)
Ink background, `rounded-t-[40px/50px/60px]`, `-mt-10 sm:-mt-12 md:-mt-14`, z-10. Heading "PROJECTS" — `.hero-heading`, same scale.
Sticky-stacking cards (3): sticky `top-24 md:top-32` in `h-[85vh]` containers; `targetScale = 1 - (total-1-index)*0.03`; `top: index*28px` offset; card `rounded-[40/50/60px] border-2 border-[#E3E8EC] bg-[#0B0D10] p-4 sm:p-6 md:p-8`.
Top row: number, category label (discipline accent), name, ghost button. Bottom row: 40/60 two-column image grid, heights `clamp(130px,16vw,230px)` / `clamp(160px,22vw,340px)` / tall right column, radius matching card.

**Per-card live interaction (left-top slot replaces a static image):**
1. **JamSpace** (SaaS · ember) — `<MiniCalendar />`: 7-day strip, 4 time slots/day; hover slot = amber highlight; clicking toggles a fake "Booked" state with a 200ms scale pop. Pure UI, no backend. Ghost button "Live Project" → URL from profile.ts.
2. **PickleSpace** (Product · ember) — `<CourtPing />`: dark mini-map (CSS, abstract street grid lines) with 5 court dots; dots pulse in sequence (CSS animation); hovering a dot shows a tooltip with a court name. Reduced motion: static dots.
3. **RouteMaster** (Game · gold) — gameplay GIF placeholder that plays on hover (static first frame otherwise), with a small "▶ HOVER TO PLAY" badge. Ghost button "View Game".

## Step 1.7 — Footer / Contact
Compact footer: "LET'S BUILD SOMETHING" in `.hero-heading` `clamp(2rem,8vw,100px)`, ContactButton, icon links (GitHub, LinkedIn, Instagram, Spotify — Lucide icons, URLs from profile.ts, TODO placeholders allowed), small print "© 2026 Victor Gadiana · Cebu City".

## Step 1.8 — QA + Deploy
Lighthouse pass, mobile sweep at 360/768/1024/1440, keyboard nav check, reduced-motion check. Deploy to Vercel. **Phase 1 ships here.**

---

# PHASE 2 — The Practice Room (3D hero)

## Step 2.1 — Setup
Add `three`, `@react-three/fiber`, `@react-three/drei`. Create `src/three/PracticeRoom.tsx`, lazy-loaded by `<HeroVisual />` with the Phase 1 placeholder as Suspense fallback and as permanent fallback when: WebGL unavailable, `prefers-reduced-motion`, or `navigator.hardwareConcurrency <= 2`.

## Step 2.2 — Scene
- Canvas: `dpr={[1, 1.5]}`, transparent background, camera at `[4, 3, 6]` looking at origin, soft fog matching ink.
- Lighting: one ambient (0.4) + one warm directional keyed ember/amber + one cool rim light. No shadows on mobile; soft shadow map on desktop only.
- **Room:** floating low-poly platform (rounded box ~6×0.3×6) with a thin glowing ember edge (emissive strip), drifting gently (drei `Float`, slow).
- Slow auto-orbit (0.05 rad/s) via custom useFrame on a group; drag-to-rotate with drei `OrbitControls` (enableZoom=false, enablePan=false, vertical clamp ±15°). Auto-orbit pauses while dragging, resumes after 3s idle.
- `frameloop` paused via IntersectionObserver when hero off-screen.

## Step 2.3 — Objects (ALL from primitives — no model files)
Seven objects placed around the platform, each a `<RoomObject id sectionId label accent>` group:
1. **Drum kit** (gold) — kick: large cylinder on side; 2 toms: small cylinders; snare: flat cylinder; 2 cymbals: thin gold discs on thin cylinder stands. → scrolls to #music
2. **Code monitor** (ember) — box screen on cylinder stand; screen face emissive dark with 4–5 thin glowing "code line" planes in ember/amber. → #work
3. **Running shoes** (cool red) — pair: stretched rounded boxes + sphere toe caps, slight angle. → #about
4. **Bike** (cool red) — 2 torus wheels, cylinder frame tubes in triangle, small saddle box. → #about
5. **Pickleball paddle** (amber) — flattened cylinder face + small cylinder handle, sphere ball beside it. → #work (PickleSpace)
6. **Game controller** (gold) — rounded box body, 2 cylinder grips, tiny sphere buttons. → #work (RouteMaster)
7. **Mixing console** (gold) — wedge box, rows of tiny cylinder knobs + box faders. → #music

## Step 2.4 — Interaction
- Hover: object lifts +0.25 (spring), emissive accent glow ramps up, cursor pointer, HTML label via drei `<Html>`: pill with object label ("DRUMMER — KIDZ THESE DAYS", "FULL-STACK DEV", "70.3 IN TRAINING", etc.), accent border.
- Click: brief scale pulse, then smooth-scroll to `sectionId`. Fire `onObjectSelect`.
- Idle hint: after 4s without interaction, one random object does a subtle bounce — invites exploration.
- Touch: tap = hover label, second tap = navigate.
- A11y: the canvas wrapper gets `aria-hidden`; navbar remains the canonical navigation.

## Step 2.5 — Polish + QA
Entry animation: objects scale in from 0 with 80ms stagger after canvas ready. Re-run Lighthouse (≥85 mobile); profile on a throttled device; verify fallback paths. Deploy.

---

# PHASE 3 — Real Assets & Content
Replace placeholders as assets arrive (marquee images, project screenshots, RouteMaster GIF, social URLs, resume-accurate stats). Add OpenGraph meta + social preview image (1200×630, Ember Tempo styled). Final QA, custom domain if available.

---

## Asset checklist (Victor supplies, any time)
1. 7 project screenshots/GIFs (marquee row 1)
2. 6 music/athletics photos (marquee row 2)
3. 9 project card images (3 each: JamSpace, PickleSpace, RouteMaster) + RouteMaster gameplay GIF
4. Live URLs: JamSpace, PickleSpace, RouteMaster, LinkedIn, Spotify, personal email
5. (Optional) cutout portrait — can be added later as an 8th room element or About visual
