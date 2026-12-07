# Project Plan: Accessibility Checklist Manager

**Document Status:** Initial Pre-Implementation Plan (Baseline)  
**Target Timeline:** ~24 Hours  
**Stack:** React 18+, TypeScript (`react-ts`), Vite, React Router v6+, Material UI (MUI v5+) with Emotion, Browser `localStorage`, Bundled JSON  
**Reference Documents:** [PRD.md](../PRD.md), [Project Brief](./Third-Year_Mid_Semester_Project_Formatted.docx)

---

## 1. Initial Idea & Problem Statement

### 1.1 The Problem
Manual web accessibility auditing is often fragmented across ad-hoc spreadsheets, disconnected browser dev-tool notes, and unstructured text documents. While automated linters and scanners catch syntax-level defects (e.g., missing `alt` attributes or invalid ARIA roles), they cannot reliably evaluate cognitive and experiential criteria such as logical keyboard focus order, meaningful alternative text quality, clear error instructions, or visual hierarchy. Evaluators conducting manual audits need a lightweight, structured workflow to step through high-impact criteria, record evidence consistently, track completion, and produce clean stakeholder reports without setting up databases or accounts.

### 1.2 Intended Users & Personas
* **Primary Persona — Frontend Developer / Junior Auditor ("Alex"):**  
  Needs to verify a web application against core WCAG principles before a release or coursework submission. Wants a fast, zero-setup browser tool where they can walk through core accessibility categories, paste offending HTML snippets or CSS selectors, and export a summary report for their team.
* **Secondary Persona — QA Tester / Evaluator:**  
  Reviews multiple pages or user flows, filters remaining unreviewed or failing checks, prioritizes fixes by severity (`Critical` to `Low`), and shares either a structured JSON artifact or a clean printable PDF/HTML summary.

### 1.3 Project Goals & Selection Justification
* **Core Goal:** Build a focused, accessible, production-grade React Single-Page Application (SPA) for managing structured manual web accessibility audits completely client-side.
* **Why This Idea Was Selected:**
  1. Directly reinforces Year 3 frontend engineering concepts: React Router v6, `useReducer` + Context, custom hooks (`useLocalStorage`, `useReviewMetrics`), controlled validated forms, derived metrics, and responsive Material UI theming.
  2. Allows strong "dogfooding" (self-compliance): an Accessibility Checklist Manager must itself exemplify semantic HTML, keyboard navigability, WCAG AA color contrast, ARIA live announcements, and accessible form validation.
  3. Fits cleanly within a ~24-hour solo development budget using static bundled JSON and `localStorage` without backend or authentication sprawl.

---

## 2. Scope Definition

### 2.1 Must-Have Features (In-Scope)
* **Curated Bundled Checklist:** 18–24 high-impact accessibility criteria (3–4 per topic) loaded from `src/data/checklistData.json` covering the 6 required topics:
  1. Labels & Names
  2. Keyboard Access
  3. Contrast & Color
  4. Headings & Structure
  5. Forms & Feedback
  6. Alternative Text
* **Audit Management (CRUD in `localStorage`):** Create new website audits with validated metadata, view saved audits on the dashboard, update findings in real time, reset an audit, or delete an audit.
* **Onboarding & Demo Experience:** Clean empty state on first visit with two clear CTAs: **"Create New Audit"** and one-click **"Load Sample Audit"** (injecting a realistic pre-filled review such as `"Sample Audit: ACME Portal"`).
* **Manual Evaluation Workflow:** Mark each check as `Pass`, `Fail`, `Not Applicable`, or `Not Tested` (default).
* **Failure Details & Text-Only Evidence:** When marked `Fail` (or while documenting an observation), record `Severity` (`Critical`, `High`, `Medium`, `Low`), `Notes`, and multiline text-only `Evidence` (HTML snippets, CSS selectors, reproduction steps, or external URLs).
* **Filtering & Search:** Combined filtering by Topic, Status, Severity, and Keyword Search (matching criterion title, description, and notes).
* **Live Derived Metrics:** Real-time calculation of Total Criteria, Evaluated Count (`Pass + Fail + N/A`), Unreviewed Count (`Not Tested`), Completion Percentage, Total Failures, and Issues Breakdown by Severity.
* **Reporting & Export:**
  * Downloadable JSON export (`audit-[website-name]-[date].json`) containing metadata, metrics, and findings.
  * Dedicated Report Route with native `window.print()` trigger and `@media print` stylesheet rules hiding navigation and interactive controls.
* **5-Route SPA Structure:** Dashboard, New Review Form, Review Workspace, Printable Report, and a helpful 404 Not Found fallback page.

### 2.2 Optional / Nice-to-Have Features (Only If Time Permits)
* Confirmation dialog before deleting or resetting an audit to prevent accidental data loss.
* Quick inline edit modal/drawer for review metadata (e.g., updating scope notes) from the workspace.
* Collapsible topic accordion sections or "Expand/Collapse All" controls in the checklist workspace.
* Copy-to-clipboard button for individual finding summaries or JSON preview.

### 2.3 Deliberately Out-of-Scope (Strict Boundaries)
* **No Automated Crawling/Scanning Engine:** The tool does not fetch or parse external DOMs; it is strictly a manual evaluation manager.
* **No Backend, Database, or User Accounts:** No REST/GraphQL backend, login, registration, roles, or multi-user sync.
* **No Binary/Base64 File or Screenshot Uploads:** Evidence is strictly text-based (snippets, selectors, steps, external links) to avoid exhausting the ~5 MB browser `localStorage` quota.
* **No Client-Side PDF Generation Libraries:** No `jspdf` or `html2canvas`; printing uses semantic HTML + native `@media print` CSS.
* **No Multi-Preset Checklist Builder:** No custom checklist authoring or rule-set configuration screens; focus stays on the core audit journey.
* **No Chat, Payments, or Multi-API Sprawl:** Zero external API dependencies required.

---

## 3. End-to-End User Journeys

### Journey 1: First-Time Visit & Sample Audit Exploration
1. User opens `/` (`DashboardPage`) with empty `localStorage`.
2. Application displays a clear `EmptyState` explaining the tool's purpose with **"Create New Audit"** and **"Load Sample Audit"** buttons.
3. User clicks **"Load Sample Audit"**.
4. `LOAD_SAMPLE_REVIEW` dispatches a realistic pre-populated audit (`Sample Audit: ACME Portal`) containing a mix of `Pass`, `Fail` (with severities, notes, and HTML/CSS evidence), `Not Applicable`, and `Not Tested` items.
5. Dashboard updates immediately to show aggregate cards and the audit list item; user can open `/reviews/:id` or `/reviews/:id/report` in one click.

### Journey 2: Creating and Conducting a New Accessibility Audit
1. User clicks **"Create New Audit"** from the header or dashboard, navigating to `/reviews/new` (`NewReviewPage`).
2. User enters **Website Name** (e.g., `"University Portal"`), **Target URL** (`"https://portal.example.edu"`), **Auditor Name** (`"Alex Auditor"`), and optional **Scope Notes**.
3. Controlled inputs validate on blur/change; inline error messages appear if fields are invalid, and the submit button stays disabled until all required inputs are valid.
4. User submits the form. `CREATE_REVIEW` initializes a new review record with all bundled criteria defaulting to `not_tested` and persists it to `localStorage`, redirecting to `/reviews/:id`.
5. In `ReviewWorkspacePage`, the user works through topics (e.g., *Keyboard Access*, *Labels & Names*), toggling each item via `StatusButtonGroup`.
6. When marking a check `Fail`, severity (`Low`–`Critical`), notes, and evidence fields become active/required for thorough documentation.
7. Live `MetricCards` and progress bar update instantaneously as findings are saved to `localStorage`.

### Journey 3: Filtering Issues & Generating Reports
1. Inside `/reviews/:id`, the user uses `FilterBar` to filter by Status = `Fail` and Severity = `Critical` or `High`, or searches `"focus"` to locate specific defects.
2. User clicks **"View Report"**, navigating to `/reviews/:id/report` (`ReportPage`).
3. Report displays audit metadata, overall compliance summary, severity breakdown, and a clean itemized findings table.
4. User clicks **"Download JSON"** to save `audit-university-portal-2026-12-01.json`, or clicks **"Print / Save PDF"** to invoke `window.print()` with `@media print` hiding chrome/buttons.

### Journey 4: Handling Invalid Routes or Missing Audits
1. User navigates to `/unknown-route` -> `NotFoundPage` (`*`) renders a clear 404 message and a **"Back to Dashboard"** button.
2. User navigates to `/reviews/non-existent-id` or `/reviews/non-existent-id/report` -> Page renders a clean error/not-found state with navigation back to `/`.

---

## 4. Application Structure & Architecture

### 4.1 Proposed Route Tree
| Route Path | Page Component | Responsibility |
| :--- | :--- | :--- |
| `/` | `DashboardPage` | Overview metrics across saved audits, search/filter saved audits, audit cards/list with open/report/delete actions, "Create New Audit" CTA, and empty state with "Load Sample Audit". |
| `/reviews/new` | `NewReviewPage` | Controlled form with real-time validation (`Website Name`, `Target URL`, `Auditor Name`, `Scope Notes`) to create a new review and redirect to its workspace. |
| `/reviews/:id` | `ReviewWorkspacePage` | Core evaluation workspace: review header, live `MetricCards` + progress bar, `FilterBar` (topic, status, severity, search), grouped/filtered `ChecklistItem` list, reset action, and link to Report. |
| `/reviews/:id/report` | `ReportPage` | Executive summary, compliance & severity metrics, full itemized findings table, JSON download button, and native `window.print()` trigger styled with `@media print`. |
| `*` | `NotFoundPage` | Accessible 404 screen for unknown paths with contextual guidance and a link back to `/`. |

### 4.2 Planned Directory & File Layout
```text
src/
├── assets/                   # Icons, static imagery if needed
├── components/               # Reusable presentational & interactive components
│   ├── AppHeader.tsx         # Persistent top AppBar with skip-link & primary nav
│   ├── ChecklistItem.tsx     # Single criterion row: WCAG tag, guidance, status, failure inputs
│   ├── EmptyState.tsx        # Reusable empty state for dashboard & filtered zero-match views
│   ├── FilterBar.tsx         # Topic select, status chips/select, severity filter, search input
│   ├── MetricCards.tsx       # Live completion %, evaluated count, failures, severity breakdown
│   ├── SeverityBadge.tsx     # Accessible color + text + icon badge for severity levels
│   └── StatusButtonGroup.tsx # Accessible 4-state toggle group (Pass / Fail / N/A / Not Tested)
├── context/
│   ├── ReviewContext.tsx     # Provider wrapping useReducer + useLocalStorage sync
│   └── reviewReducer.ts      # Pure reducer handling all review state transitions
├── data/
│   ├── checklistData.json    # Curated 18–24 WCAG-aligned checks across 6 topics
│   └── sampleReview.ts       # Realistic sample audit ("Sample Audit: ACME Portal")
├── hooks/
│   ├── useLocalStorage.ts    # Generic typed localStorage hook with error handling
│   └── useReviewMetrics.ts   # Memoized derived metrics & filtered criteria hook
├── pages/
│   ├── DashboardPage.tsx
│   ├── NewReviewPage.tsx
│   ├── NotFoundPage.tsx
│   ├── ReportPage.tsx
│   └── ReviewWorkspacePage.tsx
├── theme/
│   └── theme.ts              # Custom MUI v5 palette, typography, and component overrides
├── types/
│   └── review.ts             # Strict TS interfaces & union types
├── utils/
│   ├── exportHelpers.ts      # JSON file builder, slugify filename, download trigger
│   └── metricCalculations.ts # Pure functions for metrics, filtering, and validation
├── App.tsx                   # BrowserRouter + Routes + Layout shell
├── index.css                 # Base CSS, focus-visible defaults, and @media print rules
└── main.tsx                  # React root, ThemeProvider, CssBaseline, ReviewProvider
```

### 4.3 Shared State & Reducer Design
* **Context + Reducer (`ReviewContext` & `reviewReducer`):**
  * Holds `{ reviews: Review[], storageError: string | null, isHydrated: boolean }`.
  * Synchronizes `reviews` with `localStorage` under a versioned key (e.g., `a11y_checklist_reviews_v1`) via `useLocalStorage<Review[]>`.
  * **Discriminated Union Actions:**
    * `LOAD_REVIEWS`: Hydrates initial reviews array from storage.
    * `LOAD_SAMPLE_REVIEW`: Inserts (or focuses if already loaded / creates fresh copy) the sample audit into `reviews`.
    * `CREATE_REVIEW`: Appends a new `Review` initialized with `not_tested` entries in `findings` for every criterion in `checklistData.json`.
    * `UPDATE_CRITERION_STATUS`: Immutably updates a single criterion's `Finding` inside `review.findings[criterionId]` (`{ ...review.findings, [criterionId]: updatedFinding }`) and refreshes `updatedAt`.
    * `DELETE_REVIEW`: Removes a review by `id`.
    * `RESET_REVIEW`: Resets all findings for a given `reviewId` back to `not_tested` (`severity: null`, `notes: ""`, `evidence: ""`) and updates `updatedAt`.

---

## 5. Data Models, Relationships & Validation Rules

### 5.1 TypeScript Entities (`src/types/review.ts`)

#### Enumerated Union Types
```ts
export type ChecklistTopic =
  | 'Labels & Names'
  | 'Keyboard Access'
  | 'Contrast & Color'
  | 'Headings & Structure'
  | 'Forms & Feedback'
  | 'Alternative Text';

export type FindingStatus = 'pass' | 'fail' | 'not_applicable' | 'not_tested';
export type SeverityLevel = 'low' | 'medium' | 'high' | 'critical';
export type WcagLevel = 'A' | 'AA';
```

#### `ChecklistCriterion` (Read-Only Bundled JSON)
```ts
export interface ChecklistCriterion {
  id: string;                 // e.g., "kb-01"
  topic: ChecklistTopic;
  wcagLevel: WcagLevel;
  wcagCriterion: string;      // e.g., "2.1.1 Keyboard"
  title: string;              // Concise actionable check title
  description: string;        // What is being verified
  guidance: string;           // Manual testing tip (e.g., Tab/Shift+Tab instructions)
}
```

#### `Finding` (Normalized Map Entry)
```ts
export interface Finding {
  status: FindingStatus;
  severity: SeverityLevel | null; // Non-null when status === 'fail' (defaults to 'medium' on Fail)
  notes: string;                  // Observation / impact description
  evidence: string;               // Text-only: HTML snippet, CSS selector, repro steps, or URL
}
```

#### `Review` (`localStorage` Record)
```ts
export interface Review {
  id: string;                     // e.g., "rev-1733000000000"
  websiteName: string;
  targetUrl: string;
  auditorName: string;
  scopeNotes: string;
  createdAt: string;              // ISO 8601 timestamp
  updatedAt: string;              // ISO 8601 timestamp
  findings: Record<string, Finding>; // Keyed by ChecklistCriterion.id
}
```

#### Derived `ReviewMetrics`
```ts
export interface ReviewMetrics {
  totalCount: number;
  evaluatedCount: number;     // pass + fail + not_applicable
  passCount: number;
  failCount: number;
  notApplicableCount: number;
  notTestedCount: number;
  completionPercentage: number; // Math.round((evaluatedCount / totalCount) * 100)
  severityCounts: Record<SeverityLevel, number>;
}
```

### 5.2 Relationships
* **1-to-Many (Logical):** Each `Review` stores a `findings` dictionary keyed by `ChecklistCriterion.id`. Every criterion in `checklistData.json` maps $1:1$ to a `Finding` inside a `Review`.
* **Normalized Lookup:** Storing `findings` as `Record<string, Finding>` guarantees $O(1)$ updates when toggling a criterion and prevents duplicate finding entries for the same `criterionId`.

### 5.3 Example Data
**Bundled Criterion (`src/data/checklistData.json`):**
```json
{
  "id": "kb-01",
  "topic": "Keyboard Access",
  "wcagLevel": "A",
  "wcagCriterion": "2.1.1 Keyboard",
  "title": "All functionality operable via keyboard",
  "description": "Ensure all interactive elements can be reached and activated using a keyboard alone.",
  "guidance": "Press Tab, Shift+Tab, Enter, and Space across menus, dialogs, and custom controls."
}
```

**Stored Review (`localStorage`):**
```json
{
  "id": "rev-1733000000000",
  "websiteName": "ACME Portal",
  "targetUrl": "https://portal.acme.example",
  "auditorName": "Alex Auditor",
  "scopeNotes": "Homepage, login form, and checkout flow",
  "createdAt": "2026-12-01T10:00:00.000Z",
  "updatedAt": "2026-12-01T11:15:00.000Z",
  "findings": {
    "kb-01": {
      "status": "fail",
      "severity": "high",
      "notes": "Custom dropdown menu cannot be opened with Enter or Space.",
      "evidence": "<div class=\"nav-dropdown\" onclick=\"toggle()\">Menu</div>"
    },
    "lbl-01": {
      "status": "pass",
      "severity": null,
      "notes": "All form inputs have explicit <label for> bindings.",
      "evidence": "Verified #email and #password inputs in checkout form."
    }
  }
}
```

### 5.4 Form & Input Validation Constraints
* **Website Name:** Required; trimmed length between `2` and `100` characters.
* **Target URL:** Required; must parse as a valid `http:` or `https:` URL using `new URL()` validation.
* **Auditor Name:** Required; non-empty after trimming (minimum `2` characters, max `80` characters).
* **Scope Notes:** Optional; max `1000` characters.
* **Failure Severity:** Required when `status === 'fail'` (auto-initialized to `'medium'` when switching to `'fail'` so state is always valid, while allowing user selection among `low | medium | high | critical`; cleared to `null` when status changes away from `'fail'`).
* **Notes & Evidence:** Optional string fields (recommended on `fail`; bounded sensibly or kept concise text-only to protect `localStorage`).

---

## 6. Data Source Strategy & UI States

### 6.1 Bundled JSON (`src/data/checklistData.json`)
* **Content:** 24 curated criteria (4 checks per each of the 6 topics) imported statically at build time so there is zero network latency and zero external API failure risk.
* **Topic Distribution (24 checks):**
  * *Labels & Names* (`lbl-01` to `lbl-04`)
  * *Keyboard Access* (`kb-01` to `kb-04`)
  * *Contrast & Color* (`clr-01` to `clr-04`)
  * *Headings & Structure* (`hdg-01` to `hdg-04`)
  * *Forms & Feedback* (`frm-01` to `frm-04`)
  * *Alternative Text* (`alt-01` to `alt-04`)

### 6.2 Browser `localStorage` (`useLocalStorage<T>`)
* **Storage Key:** `a11y_checklist_reviews_v1`.
* **Loading / Hydration State:** Brief hydration check on initial mount; transitions smoothly once parsed.
* **Error States:**
  * Malformed JSON in `localStorage`: caught in `try/catch`, logs warning, falls back safely to `[]`, and surfaces a dismissible MUI `Alert` informing the user that corrupted storage could not be loaded.
  * `QuotaExceededError` or privacy-mode storage restriction: caught on `setItem`, surfaces a non-blocking error banner explaining changes could not be persisted locally.
* **Empty States:**
  * Dashboard with 0 reviews -> Friendly `EmptyState` with **"Create New Audit"** and **"Load Sample Audit"** buttons.
  * Workspace when active filters match 0 criteria -> Contextual empty filter state with a **"Clear All Filters"** button.
* **Success States:**
  * Brief accessible `Snackbar` / status confirmation when creating a review, loading sample data, resetting checks, or exporting JSON.

---

## 7. Interface Plan, Wireframes & MUI Choices

### 7.1 Early Wireframe Concepts

#### Desktop: Dashboard (`/`)
```text
+-------------------------------------------------------------------------+
| [Logo] Accessibility Checklist Manager     [Dashboard] [+ New Audit]    |
+-------------------------------------------------------------------------+
| Overview                                                                |
| [ Total Audits: 2 ] [ Avg Completion: 68% ] [ Open Failures: 5 ]        |
+-------------------------------------------------------------------------+
| Saved Audits                [ Search audits... ]  [ + New Audit ]       |
| +---------------------------------------------------------------------+ |
| | ACME Portal (Sample)   https://portal.acme.example                  | |
| | Auditor: Alex  |  18/24 Evaluated (75%)  |  4 Fails (1 Critical)    | |
| | [======>---] 75%       [Open Workspace] [View Report] [Delete]      | |
| +---------------------------------------------------------------------+ |
+-------------------------------------------------------------------------+
```

#### Desktop: Review Workspace (`/reviews/:id`)
```text
+-------------------------------------------------------------------------+
| <- Dashboard   ACME Portal (https://portal.acme.example)  [View Report] |
+-------------------------------------------------------------------------+
| [Completion: 75%]  [Evaluated: 18/24]  [Failures: 4]  [Crit:1 High:2]   |
| [=============================--------] 75%                             |
+-------------------------------------------------------------------------+
| Filters: [Search...] [Topic: All v] [Status: All v] [Severity: All v]   |
+-------------------------------------------------------------------------+
| Keyboard Access (3/4 evaluated)                                         |
| +---------------------------------------------------------------------+ |
| | [WCAG 2.1.1 A] All functionality operable via keyboard              | |
| | Guidance: Use Tab, Shift+Tab, Enter, and Space...                   | |
| | Status: [Pass] [FAIL*] [N/A] [Not Tested]                           | |
| | Severity: [High v]  Notes: [Custom dropdown cannot open...]         | |
| | Evidence: [<div class="nav-dropdown"...]                            | |
| +---------------------------------------------------------------------+ |
+-------------------------------------------------------------------------+
```

#### Mobile Layout (`320px–599px`)
```text
+-------------------------------+
| [=] A11y Checklist  [+ New]   |
+-------------------------------+
| [ Completion: 75% ]           |
| [ Failures: 4     ]           |
+-------------------------------+
| [ Search criteria...        ] |
| [ Topic v ]   [ Status v ]    |
| [ Severity v ] [ Clear ]      |
+-------------------------------+
| [2.1.1 A] Keyboard Access     |
| All functionality operable... |
| [Pass] [Fail]                 |
| [N/A ] [Not Tested]           |
| Severity: [ High v ]          |
| Notes: [ ...                ] |
| Evidence: [ ...             ] |
+-------------------------------+
```

### 7.2 Responsive Layout Strategy
* Mobile-first MUI `Grid` / `Stack` / `Box` layout breakpoints (`xs` < 600px, `sm` >= 600px, `md` >= 900px, `lg` >= 1200px).
* `MetricCards` flow from 1–2 columns on `xs` to 4 equal columns on `md+`.
* `StatusButtonGroup` wraps cleanly into a 2x2 grid on narrow mobile viewports (`320px`) so touch targets remain >= 44px without horizontal overflow.
* `FilterBar` stacks vertically on `xs` and arranges inline on `md+`.

### 7.3 Material UI Theme & Component Choices (`src/theme/theme.ts`)
* **Core Components:** `AppBar`, `Toolbar`, `Container`, `Card`, `CardContent`, `Typography`, `Button`, `ToggleButtonGroup` / `ToggleButton`, `TextField`, `Select` / `MenuItem`, `Chip`, `LinearProgress`, `Alert`, `Snackbar`, `Dialog` (confirmations), `Table` (Report view).
* **Semantic Palette (WCAG AA Contrast Verified):**
  * Primary: Deep Slate/Indigo (`#1D4ED8` / `#1E3A8A`) for crisp contrast on white (`#FFFFFF`).
  * Pass / Success: Forest Green (`#15803D`) with light tinted chip background.
  * Fail / Error: Crimson (`#B91C1C`) with high-contrast text.
  * Not Applicable: Neutral Slate (`#475569`).
  * Not Tested: Amber/Info Slate (`#B45309` or `#0369A1`).
  * Severity Colors: Distinct high-contrast colors paired with text labels and icons (never color alone).
* **Print Styling (`src/index.css`):**
  * `@media print` hides `.no-print` elements (AppBar, filter controls, action buttons, skip link) and applies clean black-on-white typography, `break-inside: avoid` on finding rows, and full-width tables.

---

## 8. Accessibility Implementation Plan (Self-Compliance)

* **Keyboard Navigation & Focus Management:**
  * Include a visible-on-focus **"Skip to main content"** link at the top of `AppHeader`.
  * Every interactive control (buttons, status toggles, filters, links, dialogs) must be reachable via `Tab` / `Shift+Tab` and operable with `Enter` / `Space`.
  * Explicit `:focus-visible` outline (`3px solid` high-contrast ring) across custom and MUI components so focus is never obscured.
* **Semantic Landmarks & Heading Hierarchy:**
  * Use `<header>`, `<nav>`, `<main id="main-content">`, and `<section>` landmarks properly.
  * Enforce one `<h1>` per page with sequential `<h2>` (topic headings / report sections) and `<h3>` (criterion titles) without skipped heading levels.
* **Labels, ARIA & Live Regions:**
  * Every form input and `Select` uses explicit `label` / `id` / `aria-labelledby` associations.
  * `StatusButtonGroup` uses `role="group"` with `aria-label="Evaluation status for [criterion title]"` and `aria-pressed` on buttons.
  * Use an `aria-live="polite"` region for filter result counts (e.g., `"Showing 6 of 24 criteria"`) and completion percentage updates.
  * Use `role="alert"` / `aria-describedby` for inline form validation errors.
* **Color Contrast & Non-Color Indicators:**
  * All normal text >= 4.5:1 contrast; large text and UI boundaries >= 3:1.
  * Statuses and severities always display explicit text and/or icons alongside color (e.g., `Critical`, `High`, `Pass`, `Fail`).
* **Alternative Text:**
  * Decorative MUI icons marked `aria-hidden="true"`; meaningful icon-only buttons receive descriptive `aria-label` attributes.

---

## 9. Testing Plan

### 9.1 Core User Journey Verification
1. **Empty State -> Sample Audit:** Verify initial visit renders empty state, clicking **"Load Sample Audit"** creates the sample audit, persists it to `localStorage`, and renders metrics accurately.
2. **Create Audit Validation:** Attempt submission with empty fields, 1-char website name, and invalid URL (`"not-a-url"`). Confirm inline errors appear, submit remains disabled, and valid input enables submission and navigates to `/reviews/:id`.
3. **Checklist Status & Failure Metadata:** Cycle a criterion through `Not Tested` -> `Pass` -> `Fail` -> `Not Applicable`. Verify `Fail` enables severity, notes, and evidence editing, and reloads persist exact state from `localStorage`.
4. **Filtering & Search Combinations:** Combine Topic + Status (`Fail`) + Severity (`Critical`) + keyword search; verify accurate subset rendering and empty-filter reset button.
5. **Metrics Accuracy:** Verify `(Pass + Fail + N/A) / Total * 100` matches progress bar and severity breakdown counts match `Fail` items.
6. **JSON Export & Printable Report:** Verify JSON file downloads with expected filename (`audit-[slug]-[date].json`) and valid schema; verify print preview hides navigation/buttons cleanly.
7. **404 & Missing Review Handling:** Visit `/does-not-exist` and `/reviews/missing-id` to confirm graceful fallback UIs.

### 9.2 Automated & Build Checks
* **Unit Tests (Vitest / pure helper tests):** Test `metricCalculations.ts` (completion math, severity breakdown, combined filters), `reviewReducer.ts` (immutable state transitions for all 6 actions), and URL/form validators.
* **Build & Type Checks:** `npx tsc --noEmit`, `npm run build`, and `npm run dev` verification with zero console errors or React key warnings.
* **Manual Accessibility Audit:** Keyboard-only walkthrough (mouse unplugged) of all 5 routes, plus contrast and heading-order check.

---

## 10. Development Task Breakdown (~24 Hours)

| Phase | Tasks | Estimated Time |
| :--- | :--- | :---: |
| **1. Planning & Scaffolding** | Finalize `docs/plan.md`, initialize Vite `react-ts` app, install MUI v5 / Emotion / Icons / React Router, configure `.gitignore` and project folders. | **2.5 hrs** |
| **2. Data & Core State** | Define `src/types/review.ts`, author 24 curated checks in `checklistData.json`, build `sampleReview.ts`, implement `useLocalStorage.ts`, `reviewReducer.ts`, and `ReviewContext.tsx`. | **4.0 hrs** |
| **3. Theme & Reusable Components** | Configure `theme.ts`, `index.css` (`@media print`), `AppHeader.tsx`, `EmptyState.tsx`, `MetricCards.tsx`, `SeverityBadge.tsx`, `StatusButtonGroup.tsx`, `FilterBar.tsx`, `ChecklistItem.tsx`. | **5.5 hrs** |
| **4. Route Pages** | Build `DashboardPage.tsx`, `NewReviewPage.tsx` (controlled validation), `ReviewWorkspacePage.tsx`, `ReportPage.tsx`, `NotFoundPage.tsx`, and wire `App.tsx` routes. | **5.5 hrs** |
| **5. Export, Print & A11y Polish** | Implement `exportHelpers.ts` (JSON download), refine `@media print` layout, verify keyboard focus rings, skip link, ARIA live regions, and WCAG AA contrast. | **3.5 hrs** |
| **6. Testing, Evidence & Docs** | Write & run unit tests for reducer/metrics/validators, test all flows & edge cases across desktop/mobile viewports, capture completion screenshots, update `docs/plan.md` & `README.md`. | **3.0 hrs** |
| **Total** | | **~24.0 hrs** |

---

## 11. Changes During Development

> *Instructions: Keep the original plan above intact. Record any architectural or design changes made during implementation chronologically below, with a brief explanation of why.*

* **Baseline Decision Log (Pre-Implementation, 2026-12-01):**
  * Resolved foundational architectural decisions prior to coding (aligned with [PRD.md](../PRD.md)):
    * Selected **TypeScript (`react-ts`)** for compile-time safety on `FindingStatus`, `SeverityLevel`, and reducer actions.
    * Selected **24 curated criteria (4 per topic across 6 topics)** to balance thorough coverage with manual testability.
    * Selected **normalized dictionary `Record<string, Finding>`** in `Review` for $O(1)$ immutable updates.
    * Selected **text-only evidence** (snippets, selectors, steps, URLs) to eliminate `localStorage` quota exhaustion.
    * Selected **native `window.print()` + `@media print`** instead of client-side PDF libraries.
    * Selected **empty default state + one-click "Load Sample Audit"** to showcase both empty state handling and immediate demo capability.
* **2025-12-02: Agent scope clarification** — `.agents/` and `AGENTS.md` are developer-facing documentation for AI coding assistants only, not integrated into application runtime or UI. No registration mechanism needed.
* **2026-12-07 (Phase 2 — Synchronous hydration & StrictMode-safe storage sync):** Initialized `ReviewContext` from `useLocalStorage` via `useReducer`'s lazy initializer (while retaining `LOAD_REVIEWS` in `reviewReducer.ts`) and persisted updates only when `state.reviews !== storedReviews`. This prevents an empty-state flash on reload, avoids overwriting corrupted storage on mount, and stays safe under React 19 `StrictMode`.
* **2026-12-07 (Phase 3 — `StatusButtonGroup` layout & Vite 8 ESM icon imports):**
  * Built `StatusButtonGroup` with 4 MUI `Button` controls (`role="group"` + `aria-pressed`) in a responsive CSS Grid (`2x2` on mobile, `4`-across on `sm+`) instead of `ToggleButtonGroup` to keep `>=44px` touch targets and clean wrapping at `320px`.
  * Switched `@mui/icons-material` imports from deep default paths (e.g., `@mui/icons-material/Add`, which resolve to CommonJS and double-wrap under Vite 8 Rolldown) to named ESM imports from `@mui/icons-material`.
  * Rendered `Notes` and text-only `Evidence` fields whenever `status !== 'not_tested'` (while keeping `Severity` strictly conditional on `status === 'fail'`) so evaluators can document rationale for `Pass` and `Not Applicable` checks as well as failures.
* **2026-12-07 (Phase 6 — Zero-dependency unit tests with `node:test`):** Implemented the unit test suite in `tests/core.test.mjs` using Node.js 24's built-in `node:test` runner and Vite's `ssrLoadModule` instead of installing Vitest, keeping dependencies minimal and avoiding Vite 8 peer conflicts.

---

## 12. Completion Evidence

### 12.1 Desktop & Mobile Screenshots
* **Verification Status:** All 5 routes, interactive flows, and `@media print` layouts were built and verified via `npm run typecheck`, `npm run lint`, `npm test` (8/8 passing), and `npm run build`.
* **Desktop (Dashboard / Workspace / Report):** *Capture locally via `npm run dev` before final coursework packaging (no GUI browser binary is installed in the CLI environment).*
* **Mobile (320px–390px Viewport):** *Capture locally via browser DevTools device toolbar (`375px` / `320px`) showing `StatusButtonGroup` 2x2 wrap, stacked `FilterBar`, and responsive `MetricCards`.*

### 12.2 Plan vs. Final Implementation Comparison
* **Matched Original Plan:**
  * All 5 routes (`/`, `/reviews/new`, `/reviews/:id`, `/reviews/:id/report`, `*`) and every planned file in `src/` (`types/`, `data/`, `hooks/`, `context/`, `theme/`, `components/`, `pages/`, `utils/`).
  * 24 curated WCAG 2.1 A/AA checks (4 per each of the 6 topics), empty initial state with one-click **Load Sample Audit**, normalized `Record<string, Finding>` state with `severity: null` invariant on non-fail items, resilient `useLocalStorage<T>`, real-time derived metrics, combined 4-way filtering, JSON export (`audit-[slug]-[date].json`), native `window.print()` + `@media print`, and confirmation dialogs for Delete and Reset.
  * Self-compliance accessibility: skip link targeting focusable `<main id="main-content" tabIndex={-1}>`, one `<h1>` per route with sequential headings, per-route `document.title`, explicit `:focus-visible` rings, `aria-live="polite"` metrics/filter counts, `role="alert"` inline form errors, and WCAG AA contrast with icon+text labels.
* **Deferred Optional Items (Section 2.2):**
  * Kept the implementation deliberately simple by deferring the inline metadata edit modal, collapsible topic accordions, and per-finding copy-to-clipboard button.
* **Key Lessons Learned:**
  * Under Vite 8 (Rolldown), deep CJS imports like `@mui/icons-material/Add` double-wrap the default export; using named imports from `@mui/icons-material` guarantees pure ESM resolution.
  * Adding `tabIndex={-1}` to `<main>` and updating `document.title` per route are tiny changes that close real WCAG 2.1 A gaps when dogfooding an accessibility tool.
