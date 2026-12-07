---
id: FEAT-sjfmga
title: Implement typed useLocalStorage hook
status: done
priority: high
labels:
    - phase-2
    - state
parent: EPIC-14c9cx
phase: p2
verify: test -f src/hooks/useLocalStorage.ts && npm run typecheck && npm run lint
created: "2026-12-07T14:15:00Z"
updated: "2026-12-07T14:18:47Z"
---

# Description
Implement a generic, typed `useLocalStorage<T>` hook that safely handles malformed JSON, invalid shapes, and `QuotaExceededError` / storage access errors without crashing the UI.

# Acceptance Criteria
- [x] Generic `useLocalStorage<T>` hook reads/writes JSON safely inside `try/catch`
- [x] Optional runtime shape validator supported on read
- [x] Exposes non-blocking `error` state and `clearError` callback

# Related Files
- src/hooks/useLocalStorage.ts — Typed localStorage persistence hook with resilience handling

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

Ran by `pine close --evidence` on 2026-12-07 — **passed** (exit 0, 334ms).

Command:

```
test -f src/hooks/useLocalStorage.ts && npm run typecheck && npm run lint
```

Output:

```
> accessibility-checklist-manager@0.1.0 typecheck
> tsc --noEmit && tsc -p tsconfig.node.json --noEmit


> accessibility-checklist-manager@0.1.0 lint
> oxlint

Found 0 warnings and 0 errors.
Finished in 11ms on 8 files with 116 rules using 20 threads.
```
