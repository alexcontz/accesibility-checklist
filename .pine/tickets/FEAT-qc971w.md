---
id: FEAT-qc971w
title: Implement exportHelpers.ts and wire JSON download on ReportPage
status: done
priority: high
labels:
    - phase-5
    - export
parent: EPIC-tw7dkm
phase: p5
verify: test -f src/utils/exportHelpers.ts && grep -q "downloadReviewJson" src/pages/ReportPage.tsx && npm run typecheck && npm run lint
created: "2026-12-07T15:00:23Z"
updated: "2026-12-07T15:01:49Z"
---

# Description
Implement JSON export helpers in `src/utils/exportHelpers.ts` (`slugifyWebsiteName`, `buildExportFilename`, `buildReviewExportPayload`, `downloadReviewJson`) and wire the **Download JSON** action with confirmation `Snackbar` on `ReportPage.tsx`.

# Acceptance Criteria
- [x] Filenames follow `audit-[website-slug]-[YYYY-MM-DD].json`
- [x] Exported JSON includes `exportedAt`, review `metadata`, `metrics`, and all 24 itemized `findings`
- [x] **Download JSON** button works on `/reviews/:id/report` and confirms download via accessible `Snackbar`

# Related Files
- src/utils/exportHelpers.ts
- src/pages/ReportPage.tsx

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

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 674ms).

Command:

```
test -f src/utils/exportHelpers.ts && grep -q "downloadReviewJson" src/pages/ReportPage.tsx && npm run typecheck && npm run lint
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit


> accessibility-checklist-manager@0.1.0 lint
> oxlint

Found 0 warnings and 0 errors.
Finished in 19ms on 24 files with 116 rules using 20 threads.
```
