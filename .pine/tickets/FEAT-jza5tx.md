---
id: FEAT-jza5tx
title: Author 24 WCAG checks and sample audit data
status: done
priority: high
labels:
    - phase-2
    - data
parent: EPIC-14c9cx
phase: p2
verify: node -e "const d = require(\"./src/data/checklistData.json\"); if (d.length !== 24) process.exit(1); const topics = new Set(d.map(x => x.topic)); if (topics.size !== 6) process.exit(1);" && npm run typecheck
created: "2026-12-07T14:15:00Z"
updated: "2026-12-07T14:18:46Z"
---

# Description
Author 24 curated WCAG A/AA criteria across all 6 required topics in `src/data/checklistData.json` and build the sample audit generator (`Sample Audit: ACME Portal`) in `src/data/sampleReview.ts`.

# Acceptance Criteria
- [x] 24 criteria (4 per each of the 6 topics) in `src/data/checklistData.json`
- [x] `checklistCriteria`, `createEmptyFinding`, `createEmptyFindings`, and `createSampleReview` exported from `src/data/sampleReview.ts`
- [x] Sample audit includes mixed `pass`, `fail` (all 4 severities with text-only evidence), `not_applicable`, and `not_tested` findings

# Related Files
- src/data/checklistData.json — 24 curated WCAG-aligned accessibility criteria
- src/data/sampleReview.ts — Typed criteria view, empty findings initializer, and sample audit builder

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

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 247ms).

Command:

```
node -e "const d = require(\"./src/data/checklistData.json\"); if (d.length !== 24) process.exit(1); const topics = new Set(d.map(x => x.topic)); if (topics.size !== 6) process.exit(1);" && npm run typecheck
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit
```
