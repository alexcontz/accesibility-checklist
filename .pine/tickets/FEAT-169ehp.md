---
id: FEAT-169ehp
title: Refine @media print CSS and accessibility self-compliance
status: done
priority: high
labels:
    - phase-5
    - a11y
parent: EPIC-tw7dkm
phase: p5
verify: grep -q "tabIndex={-1}" src/App.tsx && grep -q "@page" src/index.css && npm run typecheck && npm run lint && npm run build
created: "2026-12-07T15:00:23Z"
updated: "2026-12-07T15:01:51Z"
---

# Description
Refine `@media print` CSS for paper/PDF output and polish WCAG 2.1 A/AA self-compliance across all 5 routes.

# Acceptance Criteria
- [x] `@media print` sets `@page` margins, hides `.no-print`/snackbars, repeats table headers (`thead`), prevents clipped tables, and avoids mid-row page breaks
- [x] `#main-content` has `tabIndex={-1}` so the skip link reliably moves keyboard focus to `<main>`
- [x] High-contrast `:focus-visible` outline enforced on MUI interactive controls
- [x] Unique `document.title` set on all 5 routes and `role="alert"` attached to inline form validation errors

# Related Files
- src/index.css
- src/theme/theme.ts
- src/App.tsx
- src/pages/DashboardPage.tsx
- src/pages/NewReviewPage.tsx
- src/pages/ReviewWorkspacePage.tsx
- src/pages/ReportPage.tsx
- src/pages/NotFoundPage.tsx

## Work Evidence

Closed by `pine close --evidence` on 2026-12-07.

- Base: `8fe7a625` (last commit at or before ticket created 2026-12-07)
- Files changed (base → working tree):

```
 src/App.tsx                       |  7 +++++-
 src/index.css                     | 25 ++++++++++++++++++--
 src/pages/DashboardPage.tsx       |  6 ++++-
 src/pages/NewReviewPage.tsx       | 26 ++++++++++++++++++++-
 src/pages/NotFoundPage.tsx        |  4 ++++
 src/pages/ReportPage.tsx          | 48 ++++++++++++++++++++++++++++++++-------
 src/pages/ReviewWorkspacePage.tsx |  8 ++++++-
 src/theme/theme.ts                | 10 ++++++++
 8 files changed, 120 insertions(+), 14 deletions(-)
```

## Verification

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 2.343s).

Command:

```
grep -q "tabIndex={-1}" src/App.tsx && grep -q "@page" src/index.css && npm run typecheck && npm run lint && npm run build
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit


> accessibility-checklist-manager@0.1.0 lint
> oxlint

Found 0 warnings and 0 errors.
Finished in 13ms on 24 files with 116 rules using 20 threads.

> accessibility-checklist-manager@0.1.0 build
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit && vite build

vite v8.4.0 building client environment for production...
transforming...
✓ 11497 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:   0.28 kB
dist/assets/index-DsRfMDfJ.css    1.23 kB │ gzip:   0.62 kB
dist/assets/index-C9p7BvbG.js   517.42 kB │ gzip: 159.65 kB

[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 999ms
```
