---
id: FEAT-z4sae4
title: Build ReportPage, NotFoundPage, and wire App routes
status: done
priority: high
labels:
    - phase-4
    - pages
parent: EPIC-gr46z6
phase: p4
verify: test -f src/pages/ReportPage.tsx && test -f src/pages/NotFoundPage.tsx && grep -q "/reviews/:id/report" src/App.tsx && npm run typecheck && npm run lint && npm run build
created: "2026-12-07T14:54:21Z"
updated: "2026-12-07T14:57:16Z"
---

# Description
Build `ReportPage` (`/reviews/:id/report`), `NotFoundPage` (`*`), and wire all 5 application routes in `src/App.tsx`.

# Acceptance Criteria
- [x] `ReportPage` displays audit metadata, `MetricCards`, itemized findings table, and `window.print()` trigger
- [x] `NotFoundPage` displays accessible 404 screen with navigation back to `/` and `/reviews/new`
- [x] `src/App.tsx` configures strictly the 5 required routes (`/`, `/reviews/new`, `/reviews/:id`, `/reviews/:id/report`, `*`)

# Related Files
- src/pages/ReportPage.tsx
- src/pages/NotFoundPage.tsx
- src/App.tsx

## Work Evidence

Closed by `pine close --evidence` on 2026-12-07.

- Base: `7874b0c7` (last commit at or before ticket created 2026-12-07)
- Files changed (base → working tree):

```
 src/App.tsx        | 22 ++++++++++++++--------
 src/pages/.gitkeep |  0
 src/utils/.gitkeep |  0
 3 files changed, 14 insertions(+), 8 deletions(-)
```

## Verification

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 2.612s).

Command:

```
test -f src/pages/ReportPage.tsx && test -f src/pages/NotFoundPage.tsx && grep -q "/reviews/:id/report" src/App.tsx && npm run typecheck && npm run lint && npm run build
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit


> accessibility-checklist-manager@0.1.0 lint
> oxlint

Found 0 warnings and 0 errors.
Finished in 20ms on 23 files with 116 rules using 20 threads.

> accessibility-checklist-manager@0.1.0 build
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit && vite build

vite v8.4.0 building client environment for production...
transforming...
✓ 11496 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-C47PeYtg.css    0.96 kB │ gzip:   0.52 kB
dist/assets/index-UyBh-XPB.js   514.97 kB │ gzip: 159.04 kB

[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 1.18s
```
