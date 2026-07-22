# Plan 003: Disable smooth scrolling under prefers-reduced-motion

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md`.
>
> **Drift check (run first)**: `git diff --stat b527be6..HEAD -- src/index.css src/components/Hero.tsx src/three/PracticeRoom.tsx`
> If any in-scope file changed since this plan was written, compare the
> "Current state" excerpts against the live code before proceeding; on a
> mismatch, treat it as a STOP condition.

## Status

- **Priority**: P2
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: a11y
- **Planned at**: commit `b527be6`, 2026-06-17

## Why this matters

The site applies `scroll-behavior: smooth` globally and calls
`scrollIntoView({ behavior: 'smooth' })` for anchor navigation. Both animate
scrolling unconditionally, ignoring the user's `prefers-reduced-motion`
setting. CLAUDE.md lists "respect `prefers-reduced-motion`" as an accessibility
floor, and WCAG 2.3.3 (Animation from Interactions) expects motion to be
reducible. Users who opt out of motion (vestibular sensitivity) should get
instant jumps, not animated scrolls. The fix is small and removes a real
accessibility gap.

## Current state

**Global CSS** — `src/index.css:5-12`:

```css
html,
body,
#root {
  background-color: #0b0d10;
  color: #e3e8ec;
  font-family: 'Kanit', sans-serif;
  scroll-behavior: smooth;
}
```

**Anchor scroll helper** — `src/components/Hero.tsx:8-10` (used when a 3D object
is selected; passed to `HeroVisual` as `onObjectSelect`):

```tsx
function scrollToSection(sectionId: string) {
  document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' })
}
```

Note: the navbar links in `src/components/Navbar.tsx` are plain `<a href="#...">`
anchors — those rely on the CSS `scroll-behavior` for their smoothness, so the
CSS change in Step 1 covers them too.

**Convention**: reduced-motion in components is read with `useReducedMotion()`
from `framer-motion` (see `src/components/FadeIn.tsx:11`). For the imperative
helper, use the matching browser API `window.matchMedia('(prefers-reduced-motion: reduce)').matches`.

## Commands you will need

| Purpose   | Command          | Expected on success       |
|-----------|------------------|---------------------------|
| Typecheck | `npx tsc -b`     | exit 0, "No errors found" |
| Lint      | `npm run lint`   | exit 0                    |
| Build     | `npm run build`  | exit 0                    |

## Scope

**In scope** (the only files you should modify):
- `src/index.css`
- `src/components/Hero.tsx`

**Out of scope** (do NOT touch):
- `src/three/PracticeRoom.tsx` — listed in the drift check only because it
  consumes `onObjectSelect`; its behavior must not change.
- Any other component or the Tailwind/PostCSS config.

## Git workflow

- Branch: `advisor/003-reduced-motion-smooth-scroll`
- Commit style: conventional commits (`fix: ...` or `a11y: ...`). One commit.
- Do NOT push or open a PR unless instructed.

## Steps

### Step 1: Gate global smooth scroll behind a media query

In `src/index.css`, remove `scroll-behavior: smooth;` from the
`html, body, #root` block and instead apply it only when motion is allowed.
Target shape — keep the existing block minus that one line, then add:

```css
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}
```

Place the media query after the `html, body, #root { ... }` rule. Do not change
any other declarations in that block (background, color, font-family stay).

**Verify**: `npm run build` → exit 0. Inspect built CSS or run `npm run dev` and
confirm the rule is present (Step 3 covers behavioral check).

### Step 2: Make the imperative scroll helper respect reduced motion

In `src/components/Hero.tsx`, update `scrollToSection` to pick the scroll
behavior from the user's preference:

```tsx
function scrollToSection(sectionId: string) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.querySelector(sectionId)?.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
  })
}
```

No other change to `Hero.tsx`.

**Verify**: `npx tsc -b` → exit 0; `npm run lint` → exit 0.

### Step 3: Behavioral confirmation

Run `npm run dev`.
- **Default (motion allowed)**: click a navbar link (e.g. "Work") → page scrolls
  smoothly to the section. If desktop 3D is active, clicking an object also
  smooth-scrolls.
- **Reduced motion** (DevTools → Rendering → "Emulate prefers-reduced-motion:
  reduce", reload): clicking a navbar link jumps instantly (no animated scroll);
  object selection (if 3D active) also jumps instantly.

**Verify**: `npm run build` → exit 0.

## Test plan

No test runner configured (none in `package.json`). Manual verification only,
per Step 3 — exercise both the default and reduced-motion states.

## Done criteria

ALL must hold:

- [ ] `npx tsc -b` exits 0, "No errors found"
- [ ] `npm run lint` exits 0
- [ ] `npm run build` exits 0
- [ ] `grep -n "scroll-behavior: smooth" src/index.css` appears **only** inside
      a `@media (prefers-reduced-motion: no-preference)` block
- [ ] `scrollToSection` chooses `'auto'` when reduced motion is preferred
- [ ] Manual: navbar links jump instantly under reduced-motion emulation, smooth
      otherwise
- [ ] `git status` shows only the two in-scope files modified
- [ ] `plans/README.md` status row for 003 updated

## STOP conditions

Stop and report (do not improvise) if:

- The "Current state" excerpts don't match the live code (drift since `b527be6`).
- Removing the global `scroll-behavior` breaks anchor navigation entirely (links
  don't navigate at all) — that would indicate something else relies on it.

## Maintenance notes

- Any future scroll animation (e.g. a "scroll to top" button or scrolly-telling
  section) must apply the same `prefers-reduced-motion` gate. Consider a shared
  `scrollToSection` util if a second call site appears.
- Reviewer: confirm both the CSS *and* the JS path are gated — fixing only one
  leaves a reduced-motion gap on whichever path is missed.
</content>
