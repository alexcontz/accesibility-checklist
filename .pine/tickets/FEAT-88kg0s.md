---
id: FEAT-88kg0s
title: Scaffold Vite react-ts app and strict TypeScript config
status: done
priority: high
labels:
    - phase-1
    - setup
parent: EPIC-36xrzc
phase: p1
verify: 'test -f package.json && test -f tsconfig.json && test -f index.html && test -f src/main.tsx && grep -q "\"strict\": true" tsconfig.json && npx tsc --noEmit && npm run build'
created: "2026-12-01T20:43:54Z"
updated: "2026-12-01T21:13:04Z"
---

# Description
Initialize the Vite `react-ts` template in the repository root without overwriting existing documentation, `.pine/`, or agent configuration files. Configure strict TypeScript compilation and clean up unused Vite starter boilerplate.

# Acceptance Criteria
- [x] `package.json`, `tsconfig.json`, `index.html`, and `src/main.tsx` exist and build with Vite
- [x] TypeScript strict mode (`"strict": true`) is enabled
- [x] Unused starter assets (e.g., default Vite/React logos and sample CSS counter boilerplate) are removed
- [x] Existing `docs/`, `PRD.md`, `AGENTS.md`, `GEMINI.md`, and `.pine/` remain intact

# Related Files
- package.json
- tsconfig.json
- index.html
- src/main.tsx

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
 .pine/tickets/FEAT-88kg0s.md |   57 +-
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
 24 files changed, 3129 insertions(+), 23 deletions(-)
```

## Verification

Ran by `pine close --evidence` on 2026-12-01 — **passed** (exit 0, 645ms).

Command:

```
test -f package.json && test -f tsconfig.json && test -f index.html && test -f src/main.tsx && grep -q "\"strict\": true" tsconfig.json && npx tsc --noEmit && npm run build
```

Output:

```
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

✓ built in 95ms
```
