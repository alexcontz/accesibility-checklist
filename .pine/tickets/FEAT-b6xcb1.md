---
id: FEAT-b6xcb1
title: Add unit test suite for reducer, metrics, validators, and export helpers
status: done
priority: high
labels:
    - phase-6
    - testing
parent: EPIC-r34p0r
phase: p6
verify: npm test
created: "2026-12-07T15:25:28Z"
updated: "2026-12-07T15:27:29Z"
---

# Description
Add a clean, zero-dependency unit test suite (`tests/core.test.mjs`) using Node's built-in `node:test` runner and Vite's `ssrLoadModule`, and expose it via `npm test`.

# Acceptance Criteria
- [x] Tests verify all 24 checklist criteria across 6 topics and sample audit invariants
- [x] Tests verify all 6 `reviewReducer` actions, immutability, and `severity: null` invariant
- [x] Tests verify `calculateReviewMetrics`, combined `filterCriteria`, `validateReviewForm`, and `exportHelpers`
- [x] `npm test` passes cleanly with 0 failures

# Related Files
- tests/core.test.mjs
- package.json

## Work Evidence

Closed by `pine close --evidence` on 2026-12-07.

- Base: `d8b63e57` (last commit at or before ticket created 2026-12-07)
- Files changed (base → working tree):

```
 docs/plan.md | 23 ++++++++++++++++++-----
 package.json |  1 +
 2 files changed, 19 insertions(+), 5 deletions(-)
```

## Verification

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 1.84s).

Command:

```
npm test
```

Output:

```
> accessibility-checklist-manager@0.1.0 test
> node --test tests/*.test.mjs

▶ Bundled checklist and sample review
  ✔ loads 24 unique criteria distributed evenly across 6 topics (1.029319ms)
  ✔ builds a sample audit with valid status and severity invariants (0.590985ms)
✔ Bundled checklist and sample review (1144.081882ms)
▶ reviewReducer
  ✔ handles LOAD_REVIEWS, LOAD_SAMPLE_REVIEW, and CREATE_REVIEW immutably (0.395345ms)
  ✔ enforces severity invariants on UPDATE_CRITERION_STATUS and supports RESET/DELETE (0.260024ms)
✔ reviewReducer (0.880837ms)
▶ metricCalculations and validation
  ✔ computes completion rate, status counts, and severity breakdown accurately (0.308713ms)
  ✔ filters criteria accurately using combined topic, status, severity, and search (0.356965ms)
  ✔ validates review form fields strictly (0.282395ms)
✔ metricCalculations and validation (1.147676ms)
▶ exportHelpers
  ✔ slugifies website names, builds dated filenames, and creates full JSON payload (0.381623ms)
✔ exportHelpers (0.532543ms)
ℹ tests 8
ℹ suites 4
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1742.344299
```
