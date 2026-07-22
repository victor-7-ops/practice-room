# Plan 001: Make `npm run lint` pass (green verification baseline)

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md`.
>
> **Drift check (run first)**: `git diff --stat b527be6..HEAD -- src/components/HeroVisual.tsx src/three/PracticeRoom.tsx`
> If either in-scope file changed since this plan was written, compare the
> "Current state" excerpts against the live code before proceeding; on a
> mismatch, treat it as a STOP condition.

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: dx
- **Planned at**: commit `b527be6`, 2026-06-17

## Why this matters

`npm run lint` currently exits non-zero with 2 errors. A red lint baseline
means no pre-commit hook, CI gate, or executor can use lint as a pass/fail
signal — every future change starts from a broken baseline and the two real
warnings (a cascading-render risk and a ref-read-during-render bug) stay
buried. Getting to green makes lint a trustworthy gate and fixes two genuine
React correctness smells in the process.

## Current state

Both errors come from `eslint-plugin-react-hooks` (React Compiler rules). The
project lints with flat config in `eslint.config.js`; scripts in
`package.json`: `"lint": "eslint ."`.

**Error 1 — `src/components/HeroVisual.tsx:49`** (`react-hooks/set-state-in-effect`):
the component decides whether to enable 3D inside a `useEffect` that calls
`setState` synchronously on mount.

```tsx
// src/components/HeroVisual.tsx:42-54
export default function HeroVisual({ onObjectSelect }: HeroVisualProps) {
  const [enable3D, setEnable3D] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const smallViewport = window.innerWidth < 640
    const lowEnd = navigator.hardwareConcurrency <= 2
    setEnable3D(!reduced && !smallViewport && !lowEnd && webglAvailable())
  }, [])

  if (!enable3D) {
    return <FallbackCard />
  }
```

`webglAvailable()` (lines 32-39) and `FallbackCard` (lines 9-30) are defined in
the same file and stay as-is. This app is client-only (Vite SPA, no SSR), so
`window`/`navigator` are always defined at first render in the browser.

**Error 2 — `src/three/PracticeRoom.tsx:373`** (`react-hooks/refs`, "Cannot
access refs during render"): inside `Scene`, the JSX reads `startTime.current`
during render to pass it as a prop.

```tsx
// src/three/PracticeRoom.tsx — Scene component
const startTime = useRef<number | null>(null)   // ~line 339

useFrame((state) => {
  if (startTime.current === null) startTime.current = state.clock.elapsedTime
  // ...
})

// ~lines 373-383 (the flagged render-time ref read):
{OBJECT_DEFS.map((def, i) => (
  <RoomObject
    key={def.id}
    def={def}
    index={i}
    startTime={startTime.current ?? 0}   // <-- ref.current read during render
    bouncing={bounceId === def.id}
    onSelect={onObjectSelect}
    onInteract={markInteraction}
  />
))}
```

`RoomObject` (props interface ~line 211, component ~line 220) consumes
`startTime: number` only inside its own `useFrame`:

```tsx
// src/three/PracticeRoom.tsx — RoomObject useFrame, ~line 233
const elapsed = state.clock.elapsedTime - startTime - index * 0.08
```

So `startTime` is never needed at render time — only inside a frame callback.

**Convention**: TypeScript strict, no `any`, no blanket `// eslint-disable`.
Prefer restructuring over suppression. Match existing code style (2-space
indent, no semicolons, single quotes — see any file in `src/`).

## Commands you will need

| Purpose   | Command            | Expected on success      |
|-----------|--------------------|--------------------------|
| Typecheck | `npx tsc -b`       | exit 0, "No errors found"|
| Lint      | `npm run lint`     | exit 0, no errors        |
| Build     | `npm run build`    | exit 0                   |

## Suggested executor toolkit

- If a `react-best-practices` skill is available, consult it for the idiomatic
  way to derive state from environment APIs without an effect (lazy `useState`
  initializer).

## Scope

**In scope** (the only files you should modify):
- `src/components/HeroVisual.tsx`
- `src/three/PracticeRoom.tsx`

**Out of scope** (do NOT touch):
- `eslint.config.js` — do not relax or disable rules to "fix" the errors.
- Any other component. The fallback/enable-3D *behavior* must stay identical
  (same conditions: reduced motion, viewport < 640, hardwareConcurrency ≤ 2,
  WebGL availability).

## Git workflow

- Branch: `advisor/001-fix-lint-baseline`
- Commit style: conventional commits (repo uses e.g.
  `fix: ...`, `chore: ...`). One commit is fine for this plan.
- Do NOT push or open a PR unless the operator instructed it.

## Steps

### Step 1: Replace the effect in HeroVisual with a lazy initializer

Compute the 3D-enable decision once, in the `useState` initializer, and delete
the `useEffect`. Guard with `typeof window` so it never throws. Target shape:

```tsx
function shouldEnable3D(): boolean {
  if (typeof window === 'undefined') return false
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const smallViewport = window.innerWidth < 640
  const lowEnd = navigator.hardwareConcurrency <= 2
  return !reduced && !smallViewport && !lowEnd && webglAvailable()
}

export default function HeroVisual({ onObjectSelect }: HeroVisualProps) {
  const [enable3D] = useState(shouldEnable3D)
  // ... rest unchanged
}
```

Remove the now-unused `useEffect` import if nothing else in the file uses it
(check: `useEffect` is only used in this effect — so drop it from the
`react` import on line 1, leaving `useState`).

**Verify**: `npx tsc -b` → exit 0; `node node_modules/eslint/bin/eslint.js src/components/HeroVisual.tsx` → no errors.

### Step 2: Stop reading `startTime.current` during render in PracticeRoom

Pass the ref *object* down instead of its `.current`, and read `.current`
inside `RoomObject`'s `useFrame` (a frame callback, not render). Steps:

1. Change `RoomObjectProps.startTime` from `number` to
   `React.RefObject<number | null>` (or `{ current: number | null }`). The
   `useRef<number | null>(null)` in `Scene` already produces this type.
2. In `Scene`'s JSX, pass `startTime={startTime}` (the ref object) instead of
   `startTime={startTime.current ?? 0}`.
3. In `RoomObject`'s `useFrame`, replace the use of `startTime` with
   `(startTime.current ?? 0)`:

   ```tsx
   const elapsed = state.clock.elapsedTime - (startTime.current ?? 0) - index * 0.08
   ```

Do not change any animation math, positions, or timing constants.

**Verify**: `node node_modules/eslint/bin/eslint.js src/three/PracticeRoom.tsx` → no errors; `npx tsc -b` → exit 0.

### Step 3: Full green check

**Verify**:
- `npm run lint` → exit 0, "0 errors"
- `npx tsc -b` → "No errors found"
- `npm run build` → exit 0

## Test plan

No unit-test framework is configured in this repo (no test runner in
`package.json`), so no new automated tests. Manual verification instead:

- Run `npm run dev`, open the site on a desktop viewport ≥ 640px with WebGL
  available → the 3D Practice Room canvas renders (not the fallback card).
- Emulate reduced motion (DevTools → Rendering → "Emulate prefers-reduced-
  motion") and reload → the static `FallbackCard` renders instead. Behavior
  must match the pre-change build.

## Done criteria

ALL must hold:

- [ ] `npm run lint` exits 0 with 0 errors
- [ ] `npx tsc -b` exits 0, "No errors found"
- [ ] `npm run build` exits 0
- [ ] No `eslint-disable` comment was added anywhere
- [ ] `git status` shows only the two in-scope files modified
- [ ] 3D-vs-fallback behavior is unchanged (manual check above)
- [ ] `plans/README.md` status row for 001 updated

## STOP conditions

Stop and report (do not improvise) if:

- The "Current state" excerpts don't match the live code (drift since `b527be6`).
- Fixing Error 2 by passing the ref object causes the entry/stagger animation
  to visibly break (objects don't scale-in on load). If so, report — an
  alternative (lift `startTime` to component state set on first frame) may be
  needed.
- `npm run lint` surfaces *additional* errors beyond these two after your edits.

## Maintenance notes

- The lazy `useState(shouldEnable3D)` evaluates env once on mount and never
  re-runs — intentional. If a future requirement needs re-evaluation on resize
  (e.g. responsive 3D toggle), that becomes a deliberate resize listener, not a
  return to the setState-in-effect pattern.
- Reviewer: confirm the enable-3D conditions are byte-identical to the old
  effect, and that no rule was disabled in `eslint.config.js`.
</content>
</invoke>
