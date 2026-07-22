# Plan 004: Remove Vite-invalid `'use client'`, fix RouteMaster accent, sync CLAUDE.md stack docs

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md`.
>
> **Drift check (run first)**: `git diff --stat 2d2c5c7..HEAD -- src/components/Navbar.tsx src/content/profile.ts CLAUDE.md`
> NOTE: this plan was written against the **working tree**, which already
> contained uncommitted polish changes to `src/components/Navbar.tsx` on top of
> commit `2d2c5c7`. A diff on Navbar.tsx is therefore EXPECTED. Trust the
> "Current state" excerpts below: if the live code matches them, proceed; if it
> does not, STOP.

## Status

- **Priority**: P2
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: tech-debt + bug + docs
- **Planned at**: commit `2d2c5c7` (+ uncommitted polish pass), 2026-07-08

## Why this matters

Three small, unrelated hygiene defects bundled because each is a one-line fix:
(1) `src/components/Navbar.tsx` starts with `'use client'` — a Next.js App
Router directive that is meaningless in this Vite app and misleads future
readers/agents about the framework. (2) The RouteMaster project card in
`src/content/profile.ts` is tagged `discipline: 'music'`, so it renders with
the gold/music accent instead of the ember/dev accent — it's a Godot game, a
dev project; almost certainly a copy-paste slip. (3) `CLAUDE.md` says the
stack is "React 18" and "Lucide React for icons", but `package.json` has
`react ^19.2.6`, and the footer now uses inline brand SVGs (lucide removed
brand icons). Stale docs mislead every future agent session.

## Current state

- `src/components/Navbar.tsx` — top nav; lines 1–4 currently read:

```tsx
'use client'
import { useEffect, useState } from 'react'
import { profile } from '../content/profile'
```

- `src/content/profile.ts:167-173` — RouteMaster project entry:

```ts
      number: '03',
      name: 'RouteMaster',
      category: 'Game',
      discipline: 'music',
      description: '3D mobile game built in Godot.',
```

The `discipline` field drives the accent color (dev = ember `#FF4D1C`,
music = gold `#FFD166`, endurance = `#FF3B3B`) via the `disciplineAccent`
mapping used across components. Valid values are `'dev' | 'music' | 'endurance'`.

- `CLAUDE.md:7` — `- Vite + React 18 + TypeScript (strict)`
- `CLAUDE.md:11` — `- Lucide React for icons`
- `package.json` dependencies: `"react": "^19.2.6"`, `"lucide-react": "^1.17.0"`.
  Lucide is still used by other components (do not remove the dependency).

## Commands you will need

| Purpose   | Command          | Expected on success            |
|-----------|------------------|--------------------------------|
| Typecheck | `npx tsc -b`     | exit 0, no errors              |
| Lint      | `npm run lint`   | exit 0, "No issues found"      |
| Build     | `npm run build`  | exit 0, `dist/` produced       |

There is no test runner in this repo; these three commands are the full gate.

## Scope

**In scope** (the only files you may modify):
- `src/components/Navbar.tsx` (delete one line)
- `src/content/profile.ts` (change one word)
- `CLAUDE.md` (two doc lines)
- `plans/README.md` (status row)

**Out of scope** (do NOT touch):
- Any other component, `package.json`, `src/components/Footer.tsx`
  (the SVG icons there are intentional), any styling.
- Do NOT remove `lucide-react` from dependencies — still imported elsewhere.

## Git workflow

- Work on the current branch (`master`) unless the operator says otherwise.
- One commit, conventional style, e.g.:
  `chore: remove stray 'use client', fix RouteMaster accent, sync CLAUDE.md stack`
- Do NOT push.

## Steps

### Step 1: Delete the `'use client'` line

In `src/components/Navbar.tsx`, delete line 1 (`'use client'`). The file must
then start with `import { useEffect, useState } from 'react'`.

**Verify**: `npx tsc -b` → exit 0. `grep -n "use client" src/components/Navbar.tsx` → no matches.

### Step 2: Fix RouteMaster discipline

In `src/content/profile.ts`, in the RouteMaster project entry (around line
170), change `discipline: 'music'` to `discipline: 'dev'`. Change ONLY the
RouteMaster entry — other `'music'` values in the file (e.g. the
"singles released" stat) are correct.

**Verify**: `npx tsc -b` → exit 0. `grep -n "discipline" src/content/profile.ts` → RouteMaster entry now `'dev'`; stats entries unchanged.

### Step 3: Sync CLAUDE.md stack section

In `CLAUDE.md`:
- Line 7: change `React 18` to `React 19`.
- Line 11: change `- Lucide React for icons` to
  `- Lucide React for icons (UI glyphs only — brand/social icons are inline SVGs, see src/components/Footer.tsx)`

**Verify**: `grep -n "React 18" CLAUDE.md` → no matches.

### Step 4: Full gate + commit

**Verify**: `npx tsc -b && npm run lint && npm run build` → all exit 0.
Then commit as described in Git workflow.

## Test plan

No test runner exists. The verification gate (typecheck + lint + build) plus
the greps in each step are the full check. Visual confirmation (optional):
`npm run dev`, scroll to the Work section — RouteMaster card number/accents
should now render ember orange, matching the other dev cards.

## Done criteria

- [ ] `npx tsc -b` exits 0
- [ ] `npm run lint` exits 0
- [ ] `npm run build` exits 0
- [ ] `grep -rn "use client" src/` → no matches
- [ ] RouteMaster entry has `discipline: 'dev'`
- [ ] `grep -n "React 18" CLAUDE.md` → no matches
- [ ] `git status` shows no modified files outside the in-scope list
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back if:

- `src/components/Navbar.tsx` does not start with `'use client'` (already fixed).
- The RouteMaster entry is not at ~line 170 or its `discipline` is no longer `'music'`.
- The `discipline` union type does not include `'dev'`.
- Any verification fails twice after a reasonable fix attempt.

## Maintenance notes

- If the site ever migrates to Next.js, `'use client'` directives become
  meaningful again — this deletion is Vite-specific hygiene.
- Reviewer: confirm only the RouteMaster entry changed in profile.ts (diff
  should be exactly one word plus the Navbar deletion and CLAUDE.md lines).
