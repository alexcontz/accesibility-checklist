# Accessibility Checklist Manager

A client-side React + TypeScript single-page application for planning, executing, and reporting manual WCAG 2.1 (Level A & AA) web accessibility audits—with zero backend setup required.

## Overview & Purpose

Automated linters catch syntax-level accessibility defects, but meaningful audits still require human verification of keyboard navigation, focus visibility, heading hierarchy, form error instructions, contrast, and alternative text quality. **Accessibility Checklist Manager** gives developers and QA evaluators a structured, accessible browser workspace to evaluate 24 high-impact criteria, capture text-only evidence, track live progress, and export clean stakeholder reports.

## Main Features

- **24 Curated WCAG Criteria:** 4 manual checks across each of the 6 core topics (*Labels & Names*, *Keyboard Access*, *Contrast & Color*, *Headings & Structure*, *Forms & Feedback*, *Alternative Text*).
- **Onboarding & Demo Flow:** Clean empty state on first visit with both **Create New Audit** and one-click **Load Sample Audit** (`Sample Audit: ACME Portal`).
- **Validated Audit Creation:** Controlled form with inline validation for Website Name, Target URL (`http://` / `https://`), Auditor Name, and optional Scope Notes.
- **Interactive Evaluation Workspace:** 4-state status buttons (`Pass`, `Fail`, `Not Applicable`, `Not Tested`), conditional failure severity (`Critical`, `High`, `Medium`, `Low`), audit notes, and text-only evidence (HTML snippets, CSS selectors, reproduction steps, or external URLs).
- **Combined Filtering & Search:** Filter by Topic, Status, Severity, and Keyword Search (matching title, description, WCAG reference, and notes) with live `aria-live="polite"` counts.
- **Live Derived Metrics:** Real-time completion percentage, progress bar, evaluated/unreviewed counts, failure count, and severity breakdown.
- **Export & Printable Reporting:** Downloadable JSON reports (`audit-[website-name]-[YYYY-MM-DD].json`) and native browser printing (`window.print()`) backed by `@media print` CSS.
- **Accessibility Self-Compliance:** Skip-to-main-content link, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<table>`), one `<h1>` per route with sequential headings, dynamic page titles, visible `:focus-visible` outlines, WCAG AA contrast, and text/icon labels alongside colors.

## Tech Stack

- **React 19** + **TypeScript** (strict mode) + **Vite 8**
- **React Router v6** (`react-router-dom`) — 5 routes (`/`, `/reviews/new`, `/reviews/:id`, `/reviews/:id/report`, `*`)
- **Material UI v5** (`@mui/material`, `@mui/icons-material`, Emotion)
- **State & Persistence:** React Context + pure `useReducer` with normalized `Record<string, Finding>` findings map synced to browser `localStorage` via `useLocalStorage<T>`
- **Quality & Testing:** `oxlint`, `tsc --noEmit`, and Node's built-in test runner (`node:test`)

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node.js 24)
- `npm`

### Local Development Setup

1. Clone the repository and enter the project directory:
   ```bash
   git clone <repository-url>
   cd accesibility_checklist
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL printed by Vite (typically `http://localhost:5173`).

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server with HMR. |
| `npm run build` | Type-check (`tsc --noEmit`) and build the production bundle in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm test` | Run unit tests for checklist data, reducer, metrics, filters, validators, and JSON export. |
| `npm run typecheck` | Run strict TypeScript checking across `tsconfig.json` and `tsconfig.node.json`. |
| `npm run lint` | Run `oxlint` across the codebase. |

## Data Sources & Persistence

- **Bundled Checklist JSON ([src/data/checklistData.json](./src/data/checklistData.json)):** Static, read-only array of 24 WCAG 2.1 A/AA criteria loaded at build time with zero external network dependencies.
- **Browser `localStorage` (`a11y_checklist_reviews_v1`):** All created audits and recorded findings are persisted locally in the user's browser via `useLocalStorage<T>`. Malformed JSON, unexpected data shapes, and `QuotaExceededError` / privacy-blocked storage conditions are caught safely and surfaced as a non-blocking alert without crashing the UI.

## Known Limitations

- **Client-side only:** Audits live in browser `localStorage` on the current device/browser profile; clearing site data removes saved audits unless exported to JSON first.
- **No automated scanning:** By design, this is a manual evaluation tool and does not fetch or scan external web pages.
- **Text-only evidence:** Binary images and screenshot uploads are intentionally excluded to stay well within browser `localStorage` limits (~5 MB).
- **Fixed 24-check standard:** Uses a single curated WCAG 2.1 A/AA checklist rather than custom rule authoring.

## Potential Future Enhancements

- JSON import to restore or share previously exported audit files across devices.
- Inline editing of audit metadata (website name, target URL, scope notes) from the workspace.
- Optional collapsible topic sections and copy-to-clipboard buttons for individual findings.

## Project Documentation

- [Product Requirements Document (PRD.md)](./PRD.md)
- [Project Plan, Architecture & Change Log (docs/plan.md)](./docs/plan.md)
