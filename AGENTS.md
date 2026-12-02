# AGENTS.md — Accessibility Checklist Manager

**Scope:** Developer-facing instructions for AI coding agents only. These rules guide development workflows and are **not integrated** into the application runtime or user interface.

Concise, repository-specific rules for AI coding agents during development. Read the referenced docs on demand when needed.

## Reference Docs (Read On Demand)

- `PRD.md` — authoritative requirements, routes, schemas, and acceptance criteria.
- `docs/plan.md` — baseline architecture, task breakdown, and append-only change log.
- `docs/pine.md` — repo-specific Pine CLI quick reference.

## Tooling & Verification

- **Package manager / toolchain:** Node.js + `npm` + Vite (`react-ts`, TypeScript strict mode in `tsconfig.json` / `tsconfig.node.json`, `oxlint`).
- **Pre-completion checks:**
  - Type-check: `npm run typecheck` (or `npx tsc --noEmit` for `src/`)
  - Lint: `npm run lint` (`oxlint` via `.oxlintrc.json`)
  - Production build: `npm run build`
  - Tests (when present): `npm test`
  - Workspace integrity: `pine doctor`
- **New clone setup:** Run `npm install` and `pine setup merge` once so `.pine/tickets/*.md` uses Pine's field-level git merge driver.

## Architecture & State Rules

- **Stack:** Functional React components only (React 19), React Router v6 (`react-router-dom`), Material UI v5 (`@mui/material`, `@mui/icons-material`, Emotion), Context + `useReducer`, and `localStorage` via typed `useLocalStorage<T>`.
- **Normalized findings:** Store `Review.findings` as `Record<string, Finding>` keyed by `criterionId` (never an array), updated immutably. When `status !== 'fail'`, `severity` must be `null`.
- **Seed & empty state:** Default `localStorage` state must be empty on first visit, offering both **Create New Audit** and a one-click **Load Sample Audit** action.
- **Storage resilience:** `useLocalStorage` must safely handle malformed JSON and `QuotaExceededError` without crashing the UI.
- **5 routes only:** `/`, `/reviews/new`, `/reviews/:id`, `/reviews/:id/report`, and `*` (`NotFoundPage`).

## Strict Anti-Patterns (Do Not Implement)

- **No** backend server, database, authentication, or user accounts.
- **No** automated DOM crawling/scanning engine (this is a manual audit manager).
- **No** binary or Base64 image/screenshot uploads—evidence is strictly text-only (HTML snippets, CSS selectors, repro steps, or external URLs) to protect `localStorage` quota.
- **No** client-side PDF libraries (`jspdf`, `html2canvas`, `pdfmake`)—use native `window.print()` with `@media print` CSS.
- **No** multi-preset checklist builder or over-configurable audit templates.
- **Never** commit `node_modules/`, `dist/`, `.env*`, `.DS_Store`, `.vscode/`, or `.idea/`.

## Accessibility & Planning Discipline

- **Dogfood accessibility:** One `<h1>` per page with sequential headings, semantic landmarks (`<header>`, `<nav>`, `<main>`), skip-to-content link, visible `:focus-visible` outlines, `aria-live="polite"` for dynamic filter/metric updates, controlled MUI forms with inline `helperText`/`error`, and text/icon labels alongside status/severity colors (WCAG AA contrast).
- **Preserve baseline plan:** Never rewrite earlier sections of `docs/plan.md` to match finished code. Append deviations and reasons chronologically under `## 11. Changes During Development`.

<!-- pine:begin recipe=agents profile=full version=0.10.0 hash=a566773705f77e40 -->
This project uses Pine for issue tracking.

## Pine issue tracking

This repository uses [Pine](https://github.com/underworld14/pine) — git-native issue tracking in `.pine/` (tickets + learnings, branch-scoped, committed with your code).

### Always do

- Track work with **Pine tickets** — do **not** use markdown TODO lists for issue tracking.
- Start with `pine context` (compact briefing by default; `--full` for everything); pick work with `pine ready`.
- Planning a non-trivial change? `pine create --type feature --title "…"` first, move it to `doing`, and when done `pine close <ID> --evidence` (runs the ticket's `verify:` proof command — refusing to close when it fails — then marks done and attaches the file-change evidence). Run `pine prompt <ID>` for a ready-made brief.
- Commit ticket edits with the code they describe — Pine never commits for you. Stage `.pine/tickets/<ID>.md` in that commit (or make one `pine:` commit per session) rather than one commit per status move.
- Write progress back to `.pine/tickets/<ID>.md` (or `pine update` / `pine close`). Move tickets by editing `status` (board columns: todo, doing, testing, done).
- Capture durable insights with `pine learn "…"` into `.pine/MEMORY.md` or `.pine/memory/<topic>.md` (not a new LRN file per ticket). Use `--scope ticket` only for ephemeral ticket notes.
- Preferences that apply in **every** repo (your tools, style, habits) belong in your machine-wide memory: `pine learn -g "…"` → `~/.pine/`. Project memory wins on conflict.

### Full workflow

When you need the complete Pine workflow (commands, write-back rules, learnings lifecycle), **load the pine skill**:

- Codex / Factory / Gemini / generic agents: `.agents/skills/pine/SKILL.md`
- Claude Code: `.claude/skills/pine/SKILL.md`

If no skill file is installed, use `pine context` and `pine --help`.
<!-- pine:end -->
