---
id: FEAT-88kg0s
title: Scaffold Vite react-ts app and strict TypeScript config
status: todo
priority: high
labels:
    - phase-1
    - setup
parent: EPIC-36xrzc
phase: p1
verify: test -f package.json && test -f tsconfig.json && test -f index.html && test -f src/main.tsx
created: "2026-12-01T20:43:54Z"
updated: "2026-12-01T20:43:54Z"
---

# Description
Initialize the Vite `react-ts` template in the repository root without overwriting existing documentation, `.pine/`, or agent configuration files. Configure strict TypeScript compilation and clean up unused Vite starter boilerplate.

# Acceptance Criteria
- [ ] `package.json`, `tsconfig.json`, `index.html`, and `src/main.tsx` exist and build with Vite
- [ ] TypeScript strict mode (`"strict": true`) is enabled
- [ ] Unused starter assets (e.g., default Vite/React logos and sample CSS counter boilerplate) are removed
- [ ] Existing `docs/`, `PRD.md`, `AGENTS.md`, `GEMINI.md`, and `.pine/` remain intact

# Related Files
- package.json
- tsconfig.json
- index.html
- src/main.tsx
