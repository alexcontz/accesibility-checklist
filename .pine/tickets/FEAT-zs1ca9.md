---
id: FEAT-zs1ca9
title: Define TypeScript types in src/types/review.ts
status: done
priority: high
labels:
    - phase-2
    - data
parent: EPIC-14c9cx
phase: p2
verify: test -f src/types/review.ts && npm run typecheck
created: "2026-12-07T14:14:59Z"
updated: "2026-12-07T14:18:46Z"
---

# Description
Define strict TypeScript domain types for checklist criteria, normalized findings, reviews, creation inputs, and derived metrics in `src/types/review.ts`.

# Acceptance Criteria
- [x] `ChecklistTopic`, `FindingStatus`, `SeverityLevel`, and `WcagLevel` union types defined
- [x] `ChecklistCriterion`, `Finding`, `Review`, `CreateReviewInput`, and `ReviewMetrics` interfaces defined
- [x] `Review.findings` typed as `Record<string, Finding>` keyed by `criterionId`

# Related Files
- src/types/review.ts — Core domain TypeScript interfaces and union types

## Work Evidence

Closed by `pine close --evidence` on 2026-12-07.

- Base: `6c0357b3` (last commit at or before ticket created 2026-12-07)
- Files changed (base → working tree):

```
 src/context/.gitkeep | 0
 src/data/.gitkeep    | 0
 src/hooks/.gitkeep   | 0
 src/main.tsx         | 5 ++++-
 src/types/.gitkeep   | 0
 5 files changed, 4 insertions(+), 1 deletion(-)
```

## Verification

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 218ms).

Command:

```
test -f src/types/review.ts && npm run typecheck
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit
```
