---
id: FEAT-sg4dx5
title: Build MetricCards, FilterBar, and ChecklistItem
status: done
priority: high
labels:
    - phase-3
    - components
parent: EPIC-7v3kyr
phase: p3
verify: test -f src/components/MetricCards.tsx && test -f src/components/FilterBar.tsx && test -f src/components/ChecklistItem.tsx && npm run typecheck && npm run lint
created: "2026-12-07T14:27:34Z"
updated: "2026-12-07T14:29:49Z"
---

# Description
Build the reusable audit workspace components: `MetricCards`, `FilterBar`, and `ChecklistItem`, plus the `ChecklistFilters` type in `src/types/review.ts`.

# Acceptance Criteria
- [x] `MetricCards` renders completion %, progress bar, evaluated/unreviewed counts, failure count, severity breakdown, and `aria-live="polite"` status
- [x] `FilterBar` provides controlled search, topic, status, and severity filters with clear action and `aria-live="polite"` result count
- [x] `ChecklistItem` displays WCAG metadata, guidance, `StatusButtonGroup`, severity selector (on Fail), and text-only notes/evidence fields

# Related Files
- src/components/MetricCards.tsx
- src/components/FilterBar.tsx
- src/components/ChecklistItem.tsx
- src/types/review.ts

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

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 652ms).

Command:

```
test -f src/components/MetricCards.tsx && test -f src/components/FilterBar.tsx && test -f src/components/ChecklistItem.tsx && npm run typecheck && npm run lint
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit


> accessibility-checklist-manager@0.1.0 lint
> oxlint

Found 0 warnings and 0 errors.
Finished in 10ms on 16 files with 116 rules using 20 threads.
```
