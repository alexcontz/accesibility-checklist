---
id: FEAT-61zm7t
title: Build AppHeader, EmptyState, SeverityBadge, and StatusButtonGroup
status: done
priority: high
labels:
    - phase-3
    - components
parent: EPIC-7v3kyr
phase: p3
verify: test -f src/components/AppHeader.tsx && test -f src/components/EmptyState.tsx && test -f src/components/SeverityBadge.tsx && test -f src/components/StatusButtonGroup.tsx && npm run typecheck && npm run lint
created: "2026-12-07T14:27:34Z"
updated: "2026-12-07T14:29:48Z"
---

# Description
Build core accessible UI primitives: `AppHeader`, `EmptyState`, `SeverityBadge`, and `StatusButtonGroup`, and wire `AppHeader` into `src/App.tsx`.

# Acceptance Criteria
- [x] `AppHeader` includes skip-to-content link, semantic `<nav>`, and Dashboard / New Audit links
- [x] `EmptyState` supports reusable heading, description, optional icon, and CTA actions
- [x] `SeverityBadge` pairs WCAG AA colors with text and icon labels (never color alone)
- [x] `StatusButtonGroup` renders 4-state accessible buttons with `role="group"` and `aria-pressed` that wrap cleanly on mobile

# Related Files
- src/components/AppHeader.tsx
- src/components/EmptyState.tsx
- src/components/SeverityBadge.tsx
- src/components/StatusButtonGroup.tsx
- src/App.tsx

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

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 660ms).

Command:

```
test -f src/components/AppHeader.tsx && test -f src/components/EmptyState.tsx && test -f src/components/SeverityBadge.tsx && test -f src/components/StatusButtonGroup.tsx && npm run typecheck && npm run lint
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit


> accessibility-checklist-manager@0.1.0 lint
> oxlint

Found 0 warnings and 0 errors.
Finished in 17ms on 16 files with 116 rules using 20 threads.
```
