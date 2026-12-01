# Product Requirements Document (PRD)

## Project: Accessibility Checklist Manager

### Document Overview
* **Project Type:** Third-Year Laboratory Mid-Semester Project (Frontend Web Development)
* **Estimated Workload:** ~24 hours
* **Target Audience:** Web developers, auditors, and evaluators performing manual accessibility assessments
* **Core Goal:** Structured manual evaluation tool for web accessibility against curated standards

---

## 1. Project Objectives & Scope Boundaries

### 1.1 Core Objective
* Build a focused, production-grade single-page application (SPA) in React.
* Provide a manual accessibility audit workflow based on bundled criteria.
* Enable users to record audit status, severity, notes, and evidence per check.
* Generate aggregate metrics and exportable audit reports (JSON and printable HTML).

### 1.2 In-Scope
* Curated WCAG-aligned checklist data (18–24 checks across 6 topics) from bundled JSON.
* Manual audit workflow (`Pass`, `Fail`, `Not Applicable`, `Not Tested`).
* Text-only evidence capture (HTML/code snippets, CSS selectors, reproduction steps, external URLs), notes, and failure severities.
* Real-time metrics: completion percentage, status breakdown, and issue totals.
* Search, topic filtering, status filtering, and severity filtering.
* Local persistence using browser `localStorage` with empty state default and one-click sample audit loader.
* Data export as downloadable JSON.
* Printable HTML report via native `window.print()` and custom `@media print` stylesheet.
* Fully accessible Material UI interface with custom theme and screen reader labels.

### 1.3 Out-of-Scope (Strict Boundaries)
* **No automated scanning engine:** Application is an audit manager, not an automated crawler or parser.
* **No custom backend / database server:** Zero server-side persistence or microservices.
* **No authentication or user accounts:** No sign-in, tokens, or role-based access.
* **No payment gateways or billing modules.**
* **No real-time chat, messaging, or web-sockets.**
* **No binary/Base64 file or screenshot uploads:** Evidence is strictly text-based to protect `localStorage` quota.
* **No third-party PDF generation libraries:** Reports rely on native browser `@media print` (no `jspdf` or `html2canvas`).
* **No multi-API sprawl:** Maximum of zero to one public read-only API (pure local data & bundled JSON are prioritized).
* **No over-configuration:** Focus strictly on the primary audit user journey (no multi-preset checklist configuration).

---

## 2. Technical Stack & Architecture

### 2.1 Core Technologies
* **Runtime & Bundler:** Node.js, Vite (`react-ts` template)
* **Language / Typing:** TypeScript (`.ts` / `.tsx`) with strict type safety for criteria, findings, and reducer actions
* **Frontend Framework:** React 18+ (Functional components only)
* **Routing:** React Router v6+
* **UI Component Library:** Material UI (MUI v5+) with Emotion
* **Icons:** `@mui/icons-material`
* **State Management:** React Context API + `useReducer` for complex state transitions
* **Data Persistence:** Browser `localStorage` via typed custom hook

### 2.2 Key Architecture Constraints
* **Component Reuse:** Modular UI components with distinct responsibilities and prop interfaces.
* **Immutable State Updates:** Pure state transitions without mutating existing state objects.
* **Controlled Forms:** Strict controlled inputs with real-time validation and error feedback.
* **Custom Hooks:** Minimum of one reusable hook (e.g., `useLocalStorage`).
* **Route Structure:** 3 to 5 routes including a functional 404 (Not Found) fallback.
* **UI States:** Explicit loading, empty, success, and error states across all screens.

---

## 3. Application Routes & Navigation

| Route Path | Page Component | Key Functionality |
| :--- | :--- | :--- |
| `/` | `DashboardPage` | Overview metrics, list of saved audits, search/filter audits, new audit trigger, empty state with one-click "Load Sample Audit" action |
| `/reviews/new` | `NewReviewPage` | Controlled form with validation to initiate a new accessibility audit |
| `/reviews/:id` | `ReviewWorkspacePage` | Core audit manager: topic checklists, item status toggles, severity, notes, evidence |
| `/reviews/:id/report` | `ReportPage` | Audit summary, compliance metrics, findings breakdown, print view, JSON export |
| `*` | `NotFoundPage` | Informative 404 screen with contextual links returning to dashboard |

---

## 4. Feature Specifications & User Journeys

### 4.1 Primary User Journey
1. **First-Visit / Initiate Audit:** User views empty dashboard state (with option to click **"Load Sample Audit"**) or creates a new audit with website title, target URL, auditor name, and scope.
2. **Review Checklist:** User navigates curated checklist topics (Labels, Keyboard, Contrast, Headings, Forms, Alt Text).
3. **Record Findings:** User sets status (Pass/Fail/N/A/Not Tested), severity, notes, and text-based evidence.
4. **Monitor Progress:** User tracks real-time completion percentage and issue counts.
5. **Generate & Export Report:** User reviews final audit summary, prints HTML report (`window.print()`), or downloads JSON.

### 4.2 Bundled Checklist Criteria
* Curated focused checklist loaded from static bundled JSON (`src/data/checklistData.json`).
* **Granularity:** 18–24 high-impact checks total (3–4 checks per topic) for thorough coverage without excessive test friction.
* Mandatory criteria categories:
  * **Labels & Names:** Accessible names, input labels, button descriptors.
  * **Keyboard Access:** Tab order, keyboard traps, visible focus indicators.
  * **Contrast & Color:** Text contrast ratios, non-text contrast, color independence.
  * **Headings & Structure:** Logical hierarchy (H1-H6), landmark regions.
  * **Forms & Feedback:** Error identification, inline instructions, accessible validation.
  * **Alternative Text:** Informative images, decorative icons, complex media alternatives.

### 4.3 Review Management, Seed Data & Controlled Inputs
* **Initial Experience & Seed Strategy:**
  * Default initial state displays a clean empty state (no pre-populated audits in `localStorage`).
  * Empty state provides both a primary **"Create New Audit"** CTA and a one-click **"Load Sample Audit"** button.
  * Sample audit utility injects a realistic pre-filled review (e.g., `"Sample Audit: ACME Portal"`) with mixed Pass/Fail/N/A/Not Tested items for instant testing and demoing.
* **Review Metadata:**
  * Website Name (Required, 2–100 characters).
  * Target URL (Required, valid URL format).
  * Auditor Name (Required, non-empty string).
  * Scope Notes / Environment details (Optional, textarea).
  * Created Date and Updated Date (Auto-generated timestamps).
* **Validation Rules:**
  * Inline validation with MUI `helperText` and `error` states.
  * Form submit disabled until all required fields pass validation.

### 4.4 Checklist Evaluation & Finding State
* **Status Options per Check:**
  * `Pass` (Criterion satisfied)
  * `Fail` (Accessibility barrier detected)
  * `Not Applicable` (Criterion not relevant for page under test)
  * `Not Tested` (Default unreviewed state)
* **Failure Metadata (Conditional on `Fail` status):**
  * **Severity Level:** `Low`, `Medium`, `High`, `Critical`.
  * **Notes:** Specific observation and impact description.
  * **Text-Only Evidence:** Multiline text field for HTML/code snippets, CSS selectors, reproduction steps, or external reference URLs (no binary/Base64 file uploads).

### 4.5 Filtering & Live Metrics Calculation
* **Filters:**
  * By Topic / Category (Dropdown or Tab chips).
  * By Review Status (`All`, `Pass`, `Fail`, `Not Applicable`, `Not Tested`).
  * By Severity (`All`, `Critical`, `High`, `Medium`, `Low`).
  * Keyword search across criterion titles, descriptions, and notes.
* **Calculated Metrics (Derived State):**
  * Total Criteria Count.
  * Evaluated Count (Pass + Fail + N/A).
  * Unreviewed Count (Not Tested).
  * Completion Percentage: `(Evaluated / Total) * 100`.
  * Total Issues Found (`Fail` count).
  * Breakdown of issues by severity level.

### 4.6 Reporting & Export Capabilities
* **JSON Export:**
  * Downloads complete review payload with metadata, metrics, and itemized findings.
  * File named dynamically: `audit-[website-name]-[date].json`.
* **Printable HTML Report:**
  * Native browser print trigger (`window.print()`) backed by `@media print` CSS rules (no client-side PDF libraries).
  * Hides non-essential UI (app bar, navigation drawer, action buttons).
  * Renders clean, high-contrast tabular report suitable for paper printing and browser Print-to-PDF.

---

## 5. State Management & Data Schema

### 5.1 State Architecture
* **`ReviewContext` & `reviewReducer`:**
  * Manages global review collection and active review state with strict TypeScript discriminated union actions.
  * Findings stored as a **normalized dictionary/map keyed by `criterionId`** (`Record<string, Finding>`) for $O(1)$ lookups and immutable updates.
  * Action Types:
    * `LOAD_REVIEWS`: Hydrate reviews from storage.
    * `LOAD_SAMPLE_REVIEW`: Inject pre-populated sample audit into state and storage.
    * `CREATE_REVIEW`: Append new review with initialized checklist map.
    * `UPDATE_CRITERION_STATUS`: Immutably update single criterion (`{ ...findings, [criterionId]: updatedFinding }`).
    * `DELETE_REVIEW`: Remove an audit.
    * `RESET_REVIEW`: Reset all checks in an audit to `Not Tested`.
* **`useLocalStorage<T>` Custom Hook:**
  * Typed generic hook handling synchronization between React state and browser `localStorage`.
  * Safe JSON parsing with fallback to initial state.
  * Handles `QuotaExceededError` or browser privacy block edge cases gracefully.

### 5.2 Data Models

#### 5.2.1 Checklist Criterion (Bundled JSON)
```json
{
  "id": "kb-01",
  "topic": "Keyboard Access",
  "wcagLevel": "A",
  "wcagCriterion": "2.1.1 Keyboard",
  "title": "All functionality operable via keyboard",
  "description": "Ensure all interactive elements can be reached and activated using keyboard alone.",
  "guidance": "Use Tab, Shift+Tab, Enter, and Space to verify interactive elements."
}
```

#### 5.2.2 Review Record (`localStorage` — Normalized Findings Map)
* `findings` is stored as a dictionary keyed by `criterionId` (`Record<string, Finding>`) rather than an array to avoid duplicate entries and enable $O(1)$ immutable updates.

```json
{
  "id": "rev-1733000000000",
  "websiteName": "Example Portal",
  "targetUrl": "https://example.com",
  "auditorName": "Alex Auditor",
  "scopeNotes": "Homepage and checkout flow evaluated",
  "createdAt": "2026-11-30T10:00:00.000Z",
  "updatedAt": "2026-11-30T14:30:00.000Z",
  "findings": {
    "kb-01": {
      "status": "fail",
      "severity": "high",
      "notes": "Modal dialog traps tab focus in background layer.",
      "evidence": "<div role='dialog'> without inert background"
    },
    "lbl-01": {
      "status": "pass",
      "severity": null,
      "notes": "Form inputs contain explicit associated labels.",
      "evidence": "Inspected <label for='email'> element"
    }
  }
}
```

---

## 6. Accessibility & Interface Standards

### 6.1 Accessibility Requirements (Self-Compliance)
* **Keyboard Navigation:** Full tab stops, modal focus trapping, visible focus rings (`outline`).
* **Semantic HTML:** Correct landmark tags (`<header>`, `<main>`, `<nav>`, `<aside>`, `<footer>`, `<table>`).
* **ARIA Standards:** `aria-label`, `aria-labelledby`, `aria-describedby`, and `aria-live` for dynamic metrics.
* **Color Contrast:** All text elements meet minimum WCAG AA standard (4.5:1 for normal, 3:1 for large text).
* **Form Feedback:** Errors communicated via visual text, color, and ARIA alert associations.
* **Responsive Layout:** Clean display on mobile (320px+), tablet, and desktop viewports.

### 6.2 Material UI Theme Customization
* Customized `palette` with distinct semantic colors for statuses (Pass=Success, Fail=Error, N/A=Neutral, Not Tested=Warning/Info).
* Consistent typography scales using rem units.
* Custom component overrides for `MuiCard`, `MuiButton`, `MuiChip`, and `MuiTextField`.
* Dedicated `@media print` overrides for clean paper and PDF output.

---

## 7. Repository Structure & Deliverables

### 7.1 Required File Structure
```text
accesibility_checklist/
├── docs/
│   ├── Third-Year_Mid_Semester_Project_Formatted.docx
│   └── plan.md                      # Original project thinking, plan & evidence
├── public/                          # Static public assets (if needed)
├── src/
│   ├── assets/                      # Icons, styles, images
│   ├── components/                  # Reusable presentation components
│   │   ├── AppHeader.tsx
│   │   ├── ChecklistItem.tsx
│   │   ├── EmptyState.tsx
│   │   ├── FilterBar.tsx
│   │   ├── MetricCards.tsx
│   │   ├── SeverityBadge.tsx
│   │   └── StatusButtonGroup.tsx
│   ├── context/                     # Context and reducer files
│   │   ├── ReviewContext.tsx
│   │   └── reviewReducer.ts
│   ├── data/                        # Static bundled JSON & seed templates
│   │   ├── checklistData.json       # Curated 18-24 criteria across 6 topics
│   │   └── sampleReview.ts          # Pre-populated sample audit for one-click load
│   ├── hooks/                       # Custom typed hooks
│   │   ├── useLocalStorage.ts
│   │   └── useReviewMetrics.ts
│   ├── pages/                       # Route-level screens
│   │   ├── DashboardPage.tsx
│   │   ├── NewReviewPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── ReportPage.tsx
│   │   └── ReviewWorkspacePage.tsx
│   ├── theme/                       # MUI custom theme definition
│   │   └── theme.ts
│   ├── types/                       # TypeScript interfaces and union types
│   │   └── review.ts
│   ├── utils/                       # Calculations, exporters, validators
│   │   ├── exportHelpers.ts
│   │   └── metricCalculations.ts
│   ├── App.tsx                      # Router configuration and layout wrapper
│   ├── index.css                    # Base and @media print stylesheet rules
│   └── main.tsx                     # Entry mount with ThemeProvider and Context
├── .env.example                     # Example environment variables (if required)
├── .gitignore                       # Node and Vite exclusions
├── index.html                       # Vite entry HTML
├── package.json                     # Dependencies and scripts
├── package-lock.json                # Locked dependency tree
├── PRD.md                           # Comprehensive Product Requirements Document
├── README.md                        # Project title, setup, data source, limitations
└── tsconfig.json                    # TypeScript compiler configuration
```

### 7.2 Mandatory Documentation Requirements
* **`README.md` Requirements:**
  * Project Title and clear purpose statement.
  * Summary of main features.
  * Step-by-step setup and local development instructions.
  * Available scripts (`npm run dev`, `npm run build`, `npm run preview`, `npm test`).
  * Data sources description (bundled JSON and `localStorage`).
  * Known limitations and potential future enhancements.
* **`docs/plan.md` Requirements:**
  * Initial idea, user persona, problem statement, and justification.
  * In-scope vs. out-of-scope feature list.
  * End-to-end user journeys.
  * Proposed route tree, page responsibilities, and component breakdown.
  * Complete data models, relationships, and validation constraints.
  * UI wireframe concepts, responsive layout plan, and MUI choices.
  * Accessibility implementation plan.
  * Testing strategies (user flows, edge cases, input validation).
  * Development task breakdown and time allocation.
  * Append log of changes and design decisions made during implementation.
  * Desktop and mobile completion screenshots + comparison with original plan.

### 7.3 Git Hygiene & Submission Rules
* Frequent, descriptive commits (e.g., `feat: implement useLocalStorage hook`, `fix: focus trap in modal`).
* Clean default branch with a working production build.
* **Strictly Prohibited from Repository:**
  * `node_modules/` and build directories (`dist/`).
  * Local environment files (`.env`, `.env.local`), secrets, credentials.
  * OS and IDE files (`.DS_Store`, `.vscode/`, `.idea/`).
  * Unused large media files or starter artifacts.

---

## 8. Assessment Criteria & Weighting

| Weight | Assessment Area | Focus Criteria |
| :---: | :--- | :--- |
| **20%** | **Planning & Structure** | Detailed `docs/plan.md` covering requirements, routes, components, data model, and change log |
| **25%** | **React Implementation** | Immutable state updates, controlled forms, custom hooks, reducer/context architecture, component reuse |
| **15%** | **Data Handling** | `localStorage` persistence, bundled JSON integration, transformation helpers, edge & empty states |
| **15%** | **Interface Quality** | Polished Material UI interface, responsive design, cohesive custom theme, print styling |
| **15%** | **Accessibility & Reliability** | Semantic HTML, ARIA labels, keyboard navigability, WCAG contrast, resilient form validation |
| **10%** | **Explanation & Documentation** | Clear `README.md`, setup accuracy, documented limitations, and ability to explain all code |

---

## 9. Verification & Acceptance Criteria

### 9.1 Build & Runtime Verification
* [ ] Repository contains all required files (`package.json`, `package-lock.json`, `tsconfig.json`, `.gitignore`, `README.md`, `docs/plan.md`).
* [ ] Running `npm install` executes cleanly with zero missing dependencies.
* [ ] Running `npm run dev` starts the local Vite development server without errors.
* [ ] Running `npm run build` compiles TypeScript (`tsc`) and generates an optimized production bundle without syntax, lint, or type errors.
* [ ] Zero broken imports, zero broken routes, and zero preventable console errors or warnings.

### 9.2 Functional Verification
* [ ] Application loads curated bundled checklist criteria (18–24 items partitioned across the 6 core topics).
* [ ] Initial empty state renders cleanly with working **"Create New Audit"** and **"Load Sample Audit"** actions.
* [ ] User can create, view, update, and delete reviews stored in `localStorage` with normalized findings map.
* [ ] User can cycle check status (`Pass`, `Fail`, `Not Applicable`, `Not Tested`).
* [ ] Setting `Fail` enables severity selection (`Critical`, `High`, `Medium`, `Low`), notes, and text-only evidence fields.
* [ ] Filters (topic, status, severity, search) function accurately in combination.
* [ ] Progress bar, completion rate, and issue counts update in real-time upon any change.
* [ ] Export as JSON produces valid, formatted JSON with all review data.
* [ ] Print report triggers `window.print()` with clean `@media print` styling hiding navigation and interactive chrome.
* [ ] Navigating to invalid URLs renders the custom `NotFoundPage` with a functional home link.

### 9.3 Code Quality & Assessment Alignment
* [ ] At least one reusable custom hook (e.g., `useLocalStorage`) implemented and utilized.
* [ ] Complex state managed via `useReducer` and React Context.
* [ ] All form fields are controlled and display validation messages on blur or submit.
* [ ] Color contrast passes WCAG AA compliance across all components.
* [ ] All interactive elements are fully reachable and actionable via keyboard.
