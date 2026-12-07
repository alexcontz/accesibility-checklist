---
id: FEAT-q71mee
title: Configure MUI theme and print/focus CSS
status: done
priority: high
labels:
    - phase-3
    - theme
parent: EPIC-7v3kyr
phase: p3
verify: test -f src/theme/theme.ts && grep -q "@media print" src/index.css && npm run typecheck
created: "2026-12-07T14:27:34Z"
updated: "2026-12-07T14:29:47Z"
---

# Description
Configure the WCAG AA custom MUI v5 theme in `src/theme/theme.ts`, add skip-link, `:focus-visible`, `.sr-only`, and `@media print` rules in `src/index.css`, and mount `ThemeProvider` + `CssBaseline` in `src/main.tsx`.

# Acceptance Criteria
- [x] Custom MUI palette with WCAG AA contrast colors for primary, semantic statuses, and neutral text
- [x] `src/index.css` includes `.skip-link`, `:focus-visible`, `.sr-only`, and `@media print` rules hiding `.no-print`
- [x] `ThemeProvider` and `CssBaseline` mounted in `src/main.tsx`

# Related Files
- src/theme/theme.ts — Custom MUI v5 palette, typography, and component defaults
- src/index.css — Base styles, skip link, focus ring, and `@media print` rules
- src/main.tsx — Mounts `ThemeProvider` and `CssBaseline`

## Work Evidence

Closed by `pine close --evidence` on 2026-12-07.

- Base: `26dc4fdc` (last commit at or before ticket created 2026-12-07)
- Files changed (base → working tree):

```
 src/App.tsx             | 47 +++++++++++++++++++++++++++++++---
 src/components/.gitkeep |  0
 src/index.css           | 67 +++++++++++++++++++++++++++++++++++++++++++++++++
 src/main.tsx            | 11 +++++---
 src/theme/.gitkeep      |  0
 src/types/review.ts     |  7 ++++++
 6 files changed, 125 insertions(+), 7 deletions(-)
```

## Verification

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 509ms).

Command:

```
test -f src/theme/theme.ts && grep -q "@media print" src/index.css && npm run typecheck
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit
```
