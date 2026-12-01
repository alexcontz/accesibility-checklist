---
id: FEAT-1mebxv
title: Install MUI v5, Emotion, Icons, and React Router
status: todo
priority: high
labels:
    - phase-1
    - deps
deps:
    - FEAT-88kg0s
parent: EPIC-36xrzc
phase: p1
verify: npx tsc --noEmit && npm run build
created: "2026-12-01T20:44:01Z"
updated: "2026-12-01T20:44:01Z"
---

# Description
Install the core runtime dependencies specified in `PRD.md` Section 2.1 (`react-router-dom` v6+, `@mui/material` v5+, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`) and verify `npm install`, `npx tsc --noEmit`, and `npm run build`.

# Acceptance Criteria
- [ ] `package.json` and `package-lock.json` include `react-router-dom`, `@mui/material`, `@mui/icons-material`, `@emotion/react`, and `@emotion/styled`
- [ ] No forbidden PDF/backend dependencies (`jspdf`, `html2canvas`, etc.) are added
- [ ] `npx tsc --noEmit` and `npm run build` pass with zero errors

# Related Files
- package.json
- package-lock.json
