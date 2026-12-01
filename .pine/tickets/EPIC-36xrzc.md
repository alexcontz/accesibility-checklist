---
id: EPIC-36xrzc
title: 'Phase 1: Project Scaffolding & Tooling'
status: todo
priority: high
labels:
    - phase-1
    - setup
phase: p1
created: "2026-12-01T20:43:49Z"
updated: "2026-12-01T20:43:49Z"
---

# Description
Set up the Vite React + TypeScript foundation, install core UI/routing dependencies, and establish repository structure and git hygiene rules per `PRD.md` and `docs/plan.md`.

# Acceptance Criteria
- [ ] Vite `react-ts` project scaffolded with strict TypeScript configuration
- [ ] React Router v6+ and MUI v5+ (`@mui/material`, `@mui/icons-material`, Emotion) installed with lockfile
- [ ] `.gitignore` and `src/` folder layout match `PRD.md` Section 7.1
- [ ] `npx tsc --noEmit` and `npm run build` pass cleanly

# Related Files
- docs/plan.md — Phase 1 task breakdown
- PRD.md — Section 2.1 and Section 7.1 requirements
