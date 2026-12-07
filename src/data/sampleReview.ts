import rawChecklistData from './checklistData.json';
import type { ChecklistCriterion, Finding, Review } from '../types/review';

export const checklistCriteria: ChecklistCriterion[] =
  rawChecklistData as ChecklistCriterion[];

export function createEmptyFinding(): Finding {
  return {
    status: 'not_tested',
    severity: null,
    notes: '',
    evidence: '',
  };
}

export function createEmptyFindings(): Record<string, Finding> {
  const findings: Record<string, Finding> = {};

  for (const criterion of checklistCriteria) {
    findings[criterion.id] = createEmptyFinding();
  }

  return findings;
}

const SAMPLE_FINDINGS_OVERRIDES: Record<string, Finding> = {
  'lbl-01': {
    status: 'pass',
    severity: null,
    notes: 'Login and checkout form inputs all use explicit <label for> bindings.',
    evidence: 'Verified #email, #password, and #billing-zip inputs in DevTools.',
  },
  'lbl-02': {
    status: 'fail',
    severity: 'high',
    notes: 'Header notification bell button has no accessible name.',
    evidence: '<button class="icon-btn"><svg class="bell-icon" /></button>',
  },
  'lbl-03': {
    status: 'pass',
    severity: null,
    notes: 'Navigation and card action links clearly describe their destinations.',
    evidence: 'Checked primary nav links and dashboard quick action links.',
  },
  'lbl-04': {
    status: 'pass',
    severity: null,
    notes: 'Each route updates document.title with the page name.',
    evidence: '<title>ACME Portal — Billing Overview</title>',
  },
  'kb-01': {
    status: 'fail',
    severity: 'critical',
    notes: 'Custom account dropdown menu cannot be opened with Enter or Space.',
    evidence: '<div class="nav-dropdown" onclick="toggleMenu()">Account</div>',
  },
  'kb-02': {
    status: 'pass',
    severity: null,
    notes: 'Support modal closes cleanly with Escape and restores focus to trigger.',
    evidence: 'Tested keyboard loop inside #support-dialog with Tab and Escape.',
  },
  'kb-03': {
    status: 'fail',
    severity: 'medium',
    notes: 'Primary navigation links hide focus outline on keyboard navigation.',
    evidence: '.top-nav a:focus { outline: none; } in styles/header.css',
  },
  'kb-04': {
    status: 'pass',
    severity: null,
    notes: 'Tab sequence follows visual top-to-bottom layout across main pages.',
    evidence: 'Walked homepage and billing page with Tab and Shift+Tab.',
  },
  'clr-01': {
    status: 'fail',
    severity: 'low',
    notes: 'Footer copyright text (#9CA3AF on #FFFFFF) falls below 4.5:1 ratio.',
    evidence: 'footer .legal-note measured at 2.54:1 contrast ratio.',
  },
  'clr-02': {
    status: 'pass',
    severity: null,
    notes: 'Hero headings and card totals exceed 3:1 large text contrast.',
    evidence: 'h1 (#0F172A on #F8FAFC) measured at 17.1:1.',
  },
  'clr-03': {
    status: 'pass',
    severity: null,
    notes: 'Input borders and toggle switches meet 3:1 non-text contrast.',
    evidence: 'Checked .form-input border (#64748B on #FFFFFF = 4.7:1).',
  },
  'clr-04': {
    status: 'pass',
    severity: null,
    notes: 'Invoice status badges pair color fills with explicit text labels.',
    evidence: 'Verified Paid, Overdue, and Pending badges in grayscale mode.',
  },
  'hdg-01': {
    status: 'pass',
    severity: null,
    notes: 'Each view has one <h1> and sequential <h2>/<h3> section headings.',
    evidence: 'Inspected heading outline on Dashboard and Billing routes.',
  },
  'hdg-02': {
    status: 'pass',
    severity: null,
    notes: 'Section headings concisely summarize card and table contents.',
    evidence: 'Reviewed headings across homepage and account settings.',
  },
  'hdg-03': {
    status: 'pass',
    severity: null,
    notes: 'Layout uses semantic <header>, <nav>, <main>, and <footer> elements.',
    evidence: 'Confirmed single <main> landmark in Accessibility Tree.',
  },
  'frm-01': {
    status: 'pass',
    severity: null,
    notes: 'Checkout errors appear inline and set aria-invalid="true".',
    evidence: 'Submitted empty checkout form; verified error text links via aria-describedby.',
  },
  'alt-02': {
    status: 'not_applicable',
    severity: null,
    notes: 'Tested routes do not contain decorative background illustrations.',
    evidence: 'Checked homepage and checkout DOM for decorative <img> nodes.',
  },
  'alt-04': {
    status: 'not_applicable',
    severity: null,
    notes: 'No charts or complex diagrams exist in the audited user flows.',
    evidence: 'Scope limited to login, dashboard summary cards, and checkout.',
  },
};

export function createSampleReview(id?: string): Review {
  const now = new Date().toISOString();

  return {
    id: id ?? `rev-sample-${Date.now()}`,
    websiteName: 'Sample Audit: ACME Portal',
    targetUrl: 'https://portal.acme.example',
    auditorName: 'Alex Auditor',
    scopeNotes: 'Homepage, login form, account menu, and checkout flow (desktop & mobile).',
    createdAt: now,
    updatedAt: now,
    findings: {
      ...createEmptyFindings(),
      ...SAMPLE_FINDINGS_OVERRIDES,
    },
  };
}
