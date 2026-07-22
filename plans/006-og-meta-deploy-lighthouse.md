# Plan 006: Add OG/Twitter card meta, deploy preview to Vercel, capture Lighthouse baseline

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md`.
>
> **Drift check (run first)**: `git diff --stat 2d2c5c7..HEAD -- index.html public/`
> If `index.html` changed since this plan was written, compare the "Current
> state" excerpt against the live file before proceeding; on a mismatch, STOP.

## Status

- **Priority**: P2
- **Effort**: M
- **Risk**: LOW (meta tags) / MED (deploy step needs operator's Vercel account)
- **Depends on**: 004 and 005 recommended first (so the deployed baseline
  includes the fixes), but not a hard dependency.
- **Category**: direction + perf-measurement
- **Planned at**: commit `2d2c5c7` (+ uncommitted polish pass), 2026-07-08

## Why this matters

This is a portfolio — its links will be shared on LinkedIn, X, and chat apps.
`index.html` currently has a `<meta name="description">` and title but zero
Open Graph / Twitter card tags, so shared links preview as bare text.
Separately, CLAUDE.md sets a hard performance budget (Lighthouse mobile ≥ 85)
that nothing currently measures; two open perf findings (grain overlay
composite layer, off-screen CommitGraph/3D loops) are blocked on real data.
This plan adds the social meta, deploys a Vercel preview, and captures a
Lighthouse mobile baseline that unblocks those decisions.

## Current state

- `index.html` (23 lines) — full head today:

```html
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta
    name="description"
    content="Victor Gadiana — full-stack developer in Cebu City building products end to end with .NET and Next.js."
  />
  <title>Victor Gadiana — Full-Stack Developer</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  ...Kanit font link...
</head>
```

- `public/` — check contents at execution time; there is currently **no OG
  image asset**. Per CLAUDE.md rule 6, missing assets get labeled placeholders,
  not broken references.
- Deploy target is Vercel (CLAUDE.md). The repo is Vite; Vercel auto-detects
  (`npm run build`, output `dist/`). No `vercel.json` exists or is needed.
- Site copy/data convention: content lives in `src/content/profile.ts`, but
  `index.html` static meta is exempt (it already carries the description).

## Commands you will need

| Purpose    | Command                                             | Expected on success        |
|------------|-----------------------------------------------------|----------------------------|
| Build      | `npm run build`                                     | exit 0, `dist/` produced   |
| Lint       | `npm run lint`                                      | exit 0                     |
| Typecheck  | `npx tsc -b`                                        | exit 0                     |
| Deploy     | `npx vercel` (preview)                              | prints preview URL         |
| Lighthouse | `npx lighthouse <preview-url> --preset=perf --form-factor=mobile --screenEmulation.mobile --output=json --output-path=plans/lighthouse-baseline.json` | exit 0, JSON written |

If `npx vercel` requires login, STOP and ask the operator to run
`npx vercel login` (or provide a deployment) — do not attempt to authenticate
yourself.

## Suggested executor toolkit

- If a `vercel:deploy` skill or Vercel MCP tools are available in your
  environment, prefer them over raw `npx vercel`.

## Scope

**In scope**:
- `index.html` (add meta tags)
- `public/og-image.png` — ONLY if you can generate a simple placeholder
  locally (e.g. a 1200×630 PNG); otherwise reference the path and note the
  asset as TODO in the plan status.
- `plans/lighthouse-baseline.json` (new, generated)
- `plans/README.md` (status row + record the Lighthouse mobile perf score)

**Out of scope** (do NOT touch):
- Any `src/` file — no perf fixes in this plan, measurement only.
- No `vercel.json`, no analytics, no production (`--prod`) deploy.

## Git workflow

- Current branch (`master`). One commit for the meta tags, e.g.:
  `feat: OG/Twitter card meta for link previews`
- The Lighthouse JSON may be committed with
  `chore: record Lighthouse mobile baseline` or left untracked — operator's call;
  default: commit it.
- Do NOT push, do NOT deploy `--prod`.

## Steps

### Step 1: Add OG/Twitter meta to `index.html`

Insert after the existing `<meta name="description" ...>` block, matching its
two-space indentation:

```html
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Victor Gadiana — Full-Stack Developer" />
    <meta
      property="og:description"
      content="Victor Gadiana — full-stack developer in Cebu City building products end to end with .NET and Next.js."
    />
    <meta property="og:image" content="/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Victor Gadiana — Full-Stack Developer" />
    <meta
      name="twitter:description"
      content="Victor Gadiana — full-stack developer in Cebu City building products end to end with .NET and Next.js."
    />
    <meta name="twitter:image" content="/og-image.png" />
```

**Verify**: `npm run build` → exit 0. `grep -c "og:" index.html` → 4.

### Step 2: OG image placeholder

If you can generate a 1200×630 PNG locally (dark `#0B0D10` background, name
text optional), save as `public/og-image.png`. If you cannot generate an
image, leave the meta pointing at `/og-image.png` and record
"og-image.png asset TODO" in your status update — do not delete the tags.

**Verify**: `ls public/` → shows `og-image.png` (or documented TODO).

### Step 3: Deploy Vercel preview

Run `npx vercel` from the repo root, accept defaults (framework: Vite). Record
the preview URL.

**Verify**: `curl -sI <preview-url>` → `HTTP/2 200` (or open in browser).

### Step 4: Lighthouse mobile baseline

Run the Lighthouse command from the table against the preview URL. Extract the
performance score:
`node -e "console.log(require('./plans/lighthouse-baseline.json').categories.performance.score*100)"`

Record the score in `plans/README.md` next to this plan's status row, and note
whether it meets the CLAUDE.md budget (≥ 85).

**Verify**: the JSON file exists and the score prints as a number.

## Test plan

No unit tests apply. End-to-end validation: paste the preview URL into a card
validator (e.g. opengraph.xyz) or check `curl -s <preview-url> | grep og:` to
confirm tags are served.

## Done criteria

- [ ] `grep -c "og:" index.html` → 4; `grep -c "twitter:" index.html` → 4
- [ ] `npx tsc -b`, `npm run lint`, `npm run build` all exit 0
- [ ] Preview URL recorded in `plans/README.md`
- [ ] `plans/lighthouse-baseline.json` exists; mobile perf score recorded in README
- [ ] `git status` clean except in-scope files
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back if:

- `npx vercel` requires interactive login and none is configured.
- The Lighthouse mobile perf score is **below 85**: record the score and the
  top 3 opportunities from the report, then stop — perf fixes are a separate
  plan (findings: grain overlay in `src/index.css`, off-screen CommitGraph
  interval in `src/components/CommitGraph.tsx`), not an improvisation here.
- `index.html` head does not match the "Current state" excerpt.

## Maintenance notes

- When real project images land, replace the placeholder `og-image.png` with a
  designed 1200×630 card.
- The Lighthouse JSON is a point-in-time baseline; re-run after any perf plan
  and compare `categories.performance.score`.
- If a custom domain is added later, `og:image` should become an absolute URL
  (some scrapers don't resolve relative image paths).
