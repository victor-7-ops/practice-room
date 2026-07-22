# Plan 002: Drive the marquee parallax via direct DOM transforms, not React state

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md`.
>
> **Drift check (run first)**: `git diff --stat b527be6..HEAD -- src/components/Marquee.tsx`
> If the file changed since this plan was written, compare the "Current state"
> excerpt against the live code before proceeding; on a mismatch, treat it as a
> STOP condition.

## Status

- **Priority**: P2
- **Effort**: M
- **Risk**: MED
- **Depends on**: none (independent of 001; can run in parallel)
- **Category**: perf
- **Planned at**: commit `b527be6`, 2026-06-17

## Why this matters

`Marquee` calls `setOffset(...)` on every `scroll` event. Each call re-renders
both marquee rows — 13 image/placeholder cards — on every scroll frame. The
project's CLAUDE.md sets a Lighthouse mobile ≥ 85 perf budget; per-scroll React
reconciliation of large image cards is exactly the kind of main-thread work
that erodes it and causes scroll jank on mid/low-end mobile. The parallax is
purely visual (a `translateX`), so it should be written straight to the DOM
node via a ref inside a `requestAnimationFrame`, with zero React re-renders.

## Current state

`src/components/Marquee.tsx` — the marquee section. Two rows
(`MarqueeRow`) translate horizontally based on scroll position.

```tsx
// src/components/Marquee.tsx:49-88 (current)
export default function Marquee() {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    if (reduced) return
    const onScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const sectionTop = el.offsetTop
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reduced])

  return (
    <section ref={sectionRef} id="music" aria-label="Work and life in motion"
      className="overflow-hidden py-16">
      <MarqueeRow items={profile.marqueeRow1} label="// SHIPPED" accent="#FF4D1C"
        offset={reduced ? 0 : offset - 200} />
      <MarqueeRow items={profile.marqueeRow2} label="// LIVED" accent="#FFD166"
        offset={reduced ? 0 : -(offset - 200)} />
    </section>
  )
}
```

`MarqueeRow` (lines 7-47) currently receives `offset: number` and applies it:

```tsx
<div
  className="flex gap-3"
  style={{ transform: `translateX(${offset}px)`, willChange: 'transform' }}
>
```

Key behavior to preserve exactly:
- Row 1 transform uses `offset - 200`; row 2 uses `-(offset - 200)` (opposite
  direction). The `offset` base = `(scrollY - sectionTop + innerHeight) * 0.3`.
- When `reduced` (prefers-reduced-motion) is true, **no** scroll listener is
  attached and both rows render at `translateX(0)` equivalent (row1: `0`,
  row2: `0`). Preserve: under reduced motion, no animation, rows static.
- `MarqueeRow` also renders `<img>` or `<Placeholder>` per item — leave that
  rendering untouched.

**Convention**: hooks-based React 19, no semicolons, 2-space indent, single
quotes. Reduced-motion is read via `useReducedMotion()` from `framer-motion`
across the codebase (see `src/components/FadeIn.tsx`, `CountUp.tsx`).

## Commands you will need

| Purpose   | Command          | Expected on success       |
|-----------|------------------|---------------------------|
| Typecheck | `npx tsc -b`     | exit 0, "No errors found" |
| Lint      | `npm run lint`   | exit 0                    |
| Dev       | `npm run dev`    | serves on localhost       |
| Build     | `npm run build`  | exit 0                    |

## Scope

**In scope** (the only file you should modify):
- `src/components/Marquee.tsx`

**Out of scope** (do NOT touch):
- `src/content/profile.ts` (marquee data shape stays the same)
- `src/components/Placeholder.tsx`
- The `id="music"`, `aria-label`, and `className` on the `<section>` — anchor
  navigation depends on `id="music"`.

## Git workflow

- Branch: `advisor/002-marquee-scroll-perf`
- Commit style: conventional commits (`perf: ...`). One commit is fine.
- Do NOT push or open a PR unless instructed.

## Steps

### Step 1: Convert MarqueeRow to forward a ref instead of taking `offset`

Change `MarqueeRow` so the moving inner `<div>` exposes a ref the parent can
write to. Replace the `offset` prop with a `ref` to the translating div. Target
shape:

```tsx
import { forwardRef } from 'react'
// ...
const MarqueeRow = forwardRef<HTMLDivElement, {
  items: MarqueeItem[]
  label: string
  accent: string
}>(function MarqueeRow({ items, label, accent }, ref) {
  return (
    <div className="mb-8">
      <p className="mb-2 px-6 text-xs tracking-[0.3em] md:px-10" style={{ color: accent }}>
        {label}
      </p>
      <div ref={ref} className="flex gap-3" style={{ willChange: 'transform' }}>
        {/* item mapping UNCHANGED */}
      </div>
    </div>
  )
})
```

Keep the `item.src ? <img/> : <Placeholder/>` mapping exactly as it is.

**Verify**: `npx tsc -b` → exit 0 (it will still error until Step 2 updates the
parent — that's expected; proceed to Step 2 before re-checking).

### Step 2: Drive transforms from the parent via refs + rAF

In `Marquee`, remove `useState`/`offset`. Hold two refs to the row divs and one
to the section. In a `useEffect` (skipped entirely when `reduced`), attach a
passive scroll listener that schedules a `requestAnimationFrame` which computes
the base offset and writes `transform` directly to each row node. Target shape:

```tsx
export default function Marquee() {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return
    let raf = 0
    const update = () => {
      raf = 0
      const el = sectionRef.current
      if (!el) return
      const base = (window.scrollY - el.offsetTop + window.innerHeight) * 0.3
      if (row1Ref.current) row1Ref.current.style.transform = `translateX(${base - 200}px)`
      if (row2Ref.current) row2Ref.current.style.transform = `translateX(${-(base - 200)}px)`
    }
    const onScroll = () => {
      if (raf === 0) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <section ref={sectionRef} id="music" aria-label="Work and life in motion"
      className="overflow-hidden py-16">
      <MarqueeRow ref={row1Ref} items={profile.marqueeRow1} label="// SHIPPED" accent="#FF4D1C" />
      <MarqueeRow ref={row2Ref} items={profile.marqueeRow2} label="// LIVED" accent="#FFD166" />
    </section>
  )
}
```

Notes:
- The rAF coalescing (`if (raf === 0)`) ensures at most one transform write per
  frame regardless of scroll-event frequency.
- Under reduced motion the effect returns immediately, no transform is ever
  written, and the rows stay at their default (no `transform`) = static. This
  matches the old `reduced ? 0` behavior.
- The math (`base - 200`, `-(base - 200)`, `* 0.3`) is copied verbatim from the
  current code — do not retune it.

**Verify**: `npx tsc -b` → exit 0; `npm run lint` → exit 0.

### Step 3: Visual confirmation

Run `npm run dev`. Scroll through the marquee section:
- Both rows translate horizontally in opposite directions as you scroll
  (same feel as before).
- Scrolling is smooth; no console errors.
Then emulate reduced motion (DevTools → Rendering → "Emulate prefers-reduced-
motion: reduce") and reload: both rows are static, no movement on scroll.

**Verify**: `npm run build` → exit 0.

## Test plan

No test runner is configured (none in `package.json`). Manual verification only,
as in Step 3. If the optional `preview_*` tooling is available, capture a
before/after of scroll behavior; otherwise visual check in `npm run dev`.

## Done criteria

ALL must hold:

- [ ] `npx tsc -b` exits 0, "No errors found"
- [ ] `npm run lint` exits 0
- [ ] `npm run build` exits 0
- [ ] `Marquee.tsx` no longer calls `useState` for the offset; transforms are
      written via refs inside `requestAnimationFrame`
      (`grep -n "setOffset" src/components/Marquee.tsx` → no matches)
- [ ] Parallax still moves both rows in opposite directions on scroll (manual)
- [ ] Reduced-motion: rows static, no scroll listener attached (manual)
- [ ] `git status` shows only `src/components/Marquee.tsx` modified
- [ ] `plans/README.md` status row for 002 updated

## STOP conditions

Stop and report (do not improvise) if:

- The "Current state" excerpt doesn't match the live code (drift since `b527be6`).
- The parallax direction or magnitude visibly differs from the pre-change build
  after copying the math verbatim.
- `forwardRef` typing fights TypeScript strict in a way not resolvable by the
  shape above (report the exact `tsc` error).

## Maintenance notes

- If an actual infinite-scroll/auto-scrolling marquee is added later (duplicated
  item sets looping), this scroll-bound transform must be reconciled with that
  animation — they both write `transform` on the same node.
- Reviewer: confirm the offset math is unchanged and that nothing reintroduces a
  per-scroll `setState`. Verify the rAF is cancelled on unmount.
- Direct `.style.transform` writes bypass React; that's intentional here
  (visual-only, no state derived from it). Don't "clean it up" back into state.
</content>
