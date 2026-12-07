---
id: FEAT-9k1g4y
title: Build ReviewWorkspacePage
status: done
priority: high
labels:
    - phase-4
    - pages
parent: EPIC-gr46z6
phase: p4
verify: test -f src/pages/ReviewWorkspacePage.tsx && npm run typecheck && npm run lint
created: "2026-12-07T14:54:21Z"
updated: "2026-12-07T14:57:14Z"
---

# Description
Build `ReviewWorkspacePage` (`/reviews/:id`) with live `MetricCards`, combined `FilterBar`, topic-grouped `ChecklistItem` list, reset confirmation dialog, and graceful missing-review handling.

# Acceptance Criteria
- [x] Missing review ID renders accessible not-found state with Back to Dashboard action
- [x] Live metrics, progress bar, and combined filters update immediately on any change
- [x] Criteria grouped by the 6 topics with per-topic evaluated counts and zero-match filter empty state
- [x] Reset Checks confirmation dialog resets all criteria to `not_tested`

# Related Files
- src/pages/ReviewWorkspacePage.tsx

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

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 660ms).

Command:

```
test -f src/pages/ReviewWorkspacePage.tsx && npm run typecheck && npm run lint
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit


> accessibility-checklist-manager@0.1.0 lint
> oxlint

Found 0 warnings and 0 errors.
Finished in 13ms on 23 files with 116 rules using 20 threads.
```
