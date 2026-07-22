# Plan 005: Raise low-opacity small text to WCAG AA contrast

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md`.
>
> **Drift check (run first)**: `git diff --stat 2d2c5c7..HEAD -- src/components/Footer.tsx src/components/MiniCalendar.tsx src/components/HeroVisual.tsx`
> NOTE: this plan was written against the **working tree**, which already
> contained uncommitted polish changes to `src/components/Footer.tsx` on top of
> commit `2d2c5c7`. A diff on Footer.tsx is EXPECTED. Trust the "Current state"
> excerpts: if the live code matches them, proceed; if not, STOP.

## Status

- **Priority**: P2
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: a11y (WCAG 1.4.3 Contrast Minimum, Level AA)
- **Planned at**: commit `2d2c5c7` (+ uncommitted polish pass), 2026-07-08

## Why this matters

Several pieces of small body text use the `mist` color (`#E3E8EC`) at 40–50%
Tailwind opacity on the `ink` background (`#0B0D10`). Alpha-blended onto ink,
`text-mist/40` produces roughly `#616467`, whose contrast against `#0B0D10` is
≈ 4.0:1 — below the 4.5:1 WCAG AA minimum for normal-size text. `text-mist/50`
lands around 4.9:1 — technically passing but with no margin, and it fails on
the slightly lighter fallback-card gradient behind it. CLAUDE.md lists an
accessibility floor as a hard rule; footer small print and calendar text are
real text users need to read. Raising these to `/60` (≈ 6:1) fixes the failures
with no visible design change at these sizes.

## Current state

Text (not decorative) usages that must change:

- `src/components/Footer.tsx:59` — footer small print:

```tsx
      <p className="mt-12 text-xs text-mist/40">{profile.footerSmallPrint}</p>
```

- `src/components/MiniCalendar.tsx:26` — weekday header letters:

```tsx
          <span key={day} className="text-center text-[0.5rem] tracking-wider text-mist/40">
```

- `src/components/MiniCalendar.tsx:43` — non-highlighted day cells (inside a
  ternary):

```tsx
                    : 'bg-mist/5 text-mist/50 hover:bg-amber hover:text-ink'
```

- `src/components/HeroVisual.tsx:26` — fallback-card caption:

```tsx
        <p className="text-xs uppercase tracking-[0.3em] text-mist/50">The Practice Room</p>
```

Usages that must NOT change (decorative or large text, all pass their
applicable thresholds):

- `src/components/CourtPing.tsx:22-27` — `bg-mist/40` court lines: non-text
  graphics, no text-contrast requirement.
- `src/components/Projects.tsx:41` — `text-2xl font-black text-mist/40`
  project numbers: large bold text, 3:1 threshold applies, ≈4:1 passes.
- `text-mist/60` usages anywhere (e.g. About stats labels): already ≈6:1, pass.

## Commands you will need

| Purpose   | Command          | Expected on success            |
|-----------|------------------|--------------------------------|
| Typecheck | `npx tsc -b`     | exit 0, no errors              |
| Lint      | `npm run lint`   | exit 0, "No issues found"      |
| Build     | `npm run build`  | exit 0, `dist/` produced       |

No test runner exists in this repo.

## Scope

**In scope** (only files you may modify):
- `src/components/Footer.tsx`
- `src/components/MiniCalendar.tsx`
- `src/components/HeroVisual.tsx`
- `plans/README.md` (status row)

**Out of scope** (do NOT touch):
- `src/components/CourtPing.tsx`, `src/components/Projects.tsx` (see above).
- `src/index.css`, `tailwind.config.js`, any color token definitions.
- Any layout, spacing, or copy change.

## Git workflow

- Current branch (`master`). One commit, conventional style, e.g.:
  `fix(a11y): raise low-opacity small text to WCAG AA contrast`
- Do NOT push.

## Steps

### Step 1: Footer small print

In `src/components/Footer.tsx:59`, change `text-mist/40` to `text-mist/60`.

**Verify**: `grep -n "mist/40" src/components/Footer.tsx` → no matches.

### Step 2: MiniCalendar

In `src/components/MiniCalendar.tsx`, change line 26 `text-mist/40` →
`text-mist/60`, and in line 43's ternary `text-mist/50` → `text-mist/60`.
Leave `bg-mist/5` untouched.

**Verify**: `grep -nE "text-mist/(40|50)" src/components/MiniCalendar.tsx` → no matches.

### Step 3: HeroVisual fallback caption

In `src/components/HeroVisual.tsx:26`, change `text-mist/50` → `text-mist/60`.

**Verify**: `grep -n "mist/50" src/components/HeroVisual.tsx` → no matches.

### Step 4: Full gate + commit

**Verify**: `npx tsc -b && npm run lint && npm run build` → all exit 0.
Then commit as described in Git workflow.

## Test plan

No test runner. Machine check: the greps above. Optional visual check:
`npm run dev`, confirm footer small print and calendar remain legible and
visually consistent (change is subtle — slightly brighter grey).

## Done criteria

- [ ] `grep -rnE "text-mist/(40|50)" src/components/Footer.tsx src/components/MiniCalendar.tsx src/components/HeroVisual.tsx` → no matches
- [ ] `grep -n "bg-mist/40" src/components/CourtPing.tsx` → 6 matches (unchanged)
- [ ] `grep -n "text-mist/40" src/components/Projects.tsx` → 1 match (unchanged)
- [ ] `npx tsc -b`, `npm run lint`, `npm run build` all exit 0
- [ ] `git status` shows no modified files outside the in-scope list
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back if:

- Any "Current state" excerpt does not match the live code at the cited line
  (±3 lines is acceptable; different content is not).
- You find additional `text-mist/40` or `/50` usages on *readable text* not
  listed here — report them rather than silently expanding scope.
- Any verification fails twice after a reasonable fix attempt.

## Maintenance notes

- Convention going forward: readable text on ink at `text-mist/60` minimum;
  `/40`–`/50` reserved for decorative non-text elements and large bold display
  text. A reviewer should reject future PRs reintroducing `/40` body text.
- If the design later wants dimmer small print, change the *color token*, not
  the opacity, and verify against a contrast checker.
