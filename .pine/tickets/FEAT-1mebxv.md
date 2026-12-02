---
id: FEAT-1mebxv
title: Install MUI v5, Emotion, Icons, and React Router
status: done
priority: high
labels:
    - phase-1
    - deps
deps:
    - FEAT-88kg0s
parent: EPIC-36xrzc
phase: p1
verify: test -f package-lock.json && npx tsc --noEmit && npm run typecheck && npm run build
created: "2026-12-01T20:44:01Z"
updated: "2026-12-01T21:13:05Z"
---

# Description
Install the core runtime dependencies specified in `PRD.md` Section 2.1 (`react-router-dom` v6+, `@mui/material` v5+, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`) and verify `npm install`, `npx tsc --noEmit`, and `npm run build`.

# Acceptance Criteria
- [x] `package.json` and `package-lock.json` include `react-router-dom`, `@mui/material`, `@mui/icons-material`, `@emotion/react`, and `@emotion/styled`
- [x] No forbidden PDF/backend dependencies (`jspdf`, `html2canvas`, etc.) are added
- [x] `npx tsc --noEmit` and `npm run build` pass with zero errors

# Related Files
- package.json
- package-lock.json

## Work Evidence

Closed by `pine close --evidence` on 2026-12-01.

- Base: _(none — ticket predates git history or creation time unknown; showing uncommitted changes only)_
- Commits (1):
  - `80b0a262` — docs: initialize project plan, agent rules, and Pine issue tracking
- Files changed (base → working tree):

```
 .gitignore                   |   28 +
 .oxlintrc.json               |    8 +
 .pine/tickets/EPIC-36xrzc.md |   64 +-
 .pine/tickets/FEAT-1mebxv.md |   56 +-
 .pine/tickets/FEAT-88kg0s.md |   79 +-
 .pine/tickets/FEAT-m7tv3x.md |   37 +-
 index.html                   |   12 +
 package-lock.json            | 2764 ++++++++++++++++++++++++++++++++++++++++++
 package.json                 |   31 +
 src/App.tsx                  |   10 +
 src/assets/.gitkeep          |    0
 src/components/.gitkeep      |    0
 src/context/.gitkeep         |    0
 src/data/.gitkeep            |    0
 src/hooks/.gitkeep           |    0
 src/index.css                |   16 +
 src/main.tsx                 |   10 +
 src/pages/.gitkeep           |    0
 src/theme/.gitkeep           |    0
 src/types/.gitkeep           |    0
 src/utils/.gitkeep           |    0
 tsconfig.json                |   28 +
 tsconfig.node.json           |   24 +
 vite.config.ts               |    7 +
 24 files changed, 3151 insertions(+), 23 deletions(-)
```

## Verification

Ran by `pine close --evidence` on 2026-12-01 — **passed** (exit 0, 847ms).

Command:

```
test -f package-lock.json && npx tsc --noEmit && npm run typecheck && npm run build
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit


> accessibility-checklist-manager@0.1.0 build
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit && vite build

vite v8.4.0 building client environment for production...
transforming...
✓ 16 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.41 kB │ gzip:  0.28 kB
dist/assets/index-dxy4lSN6.css    0.19 kB │ gzip:  0.17 kB
dist/assets/index-E1pXmClw.js   219.18 kB │ gzip: 68.55 kB

✓ built in 96ms
```
