---
id: FEAT-9yv8s3
title: Implement metricCalculations utils and useReviewMetrics hook
status: done
priority: high
labels:
    - phase-4
    - utils
parent: EPIC-gr46z6
phase: p4
verify: test -f src/utils/metricCalculations.ts && test -f src/hooks/useReviewMetrics.ts && npm run typecheck && npm run lint
created: "2026-12-07T14:54:20Z"
updated: "2026-12-07T14:57:12Z"
---

# Description
Implement pure metrics, combined filtering, and form validation helpers in `src/utils/metricCalculations.ts` and the memoized `useReviewMetrics` hook in `src/hooks/useReviewMetrics.ts`.

# Acceptance Criteria
- [x] `calculateReviewMetrics` computes total, evaluated, status counts, completion %, and severity counts
- [x] `filterCriteria` combines topic, status, severity, and keyword search across title/description/WCAG/notes
- [x] `validateReviewForm` enforces required Website Name, valid http(s) URL, Auditor Name, and optional Scope Notes limit
- [x] `useReviewMetrics` memoizes derived metrics and filtered criteria

# Related Files
- src/utils/metricCalculations.ts
- src/hooks/useReviewMetrics.ts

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

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 742ms).

Command:

```
test -f src/utils/metricCalculations.ts && test -f src/hooks/useReviewMetrics.ts && npm run typecheck && npm run lint
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit


> accessibility-checklist-manager@0.1.0 lint
> oxlint

Found 0 warnings and 0 errors.
Finished in 21ms on 23 files with 116 rules using 20 threads.
```
