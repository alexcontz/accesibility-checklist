import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { createServer } from 'vite';

let server;
let sampleModule;
let reducerModule;
let metricsModule;
let exportModule;

before(async () => {
  server = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  sampleModule = await server.ssrLoadModule('/src/data/sampleReview.ts');
  reducerModule = await server.ssrLoadModule('/src/context/reviewReducer.ts');
  metricsModule = await server.ssrLoadModule('/src/utils/metricCalculations.ts');
  exportModule = await server.ssrLoadModule('/src/utils/exportHelpers.ts');
});

after(async () => {
  if (server) {
    await server.close();
  }
});

describe('Bundled checklist and sample review', () => {
  it('loads 24 unique criteria distributed evenly across 6 topics', () => {
    const { checklistCriteria } = sampleModule;
    assert.equal(checklistCriteria.length, 24);

    const ids = new Set(checklistCriteria.map((c) => c.id));
    assert.equal(ids.size, 24);

    const topicCounts = {};
    for (const criterion of checklistCriteria) {
      topicCounts[criterion.topic] = (topicCounts[criterion.topic] ?? 0) + 1;
    }

    assert.deepEqual(topicCounts, {
      'Labels & Names': 4,
      'Keyboard Access': 4,
      'Contrast & Color': 4,
      'Headings & Structure': 4,
      'Forms & Feedback': 4,
      'Alternative Text': 4,
    });
  });

  it('builds a sample audit with valid status and severity invariants', () => {
    const { checklistCriteria, createSampleReview } = sampleModule;
    const sample = createSampleReview('rev-sample-test');

    assert.equal(sample.id, 'rev-sample-test');
    assert.equal(Object.keys(sample.findings).length, 24);

    for (const criterion of checklistCriteria) {
      const finding = sample.findings[criterion.id];
      assert.ok(finding, `Missing finding for ${criterion.id}`);
      if (finding.status === 'fail') {
        assert.ok(['low', 'medium', 'high', 'critical'].includes(finding.severity));
      } else {
        assert.equal(finding.severity, null);
      }
    }
  });
});

describe('reviewReducer', () => {
  it('handles LOAD_REVIEWS, LOAD_SAMPLE_REVIEW, and CREATE_REVIEW immutably', () => {
    const { reviewReducer } = reducerModule;

    let state = { reviews: [], isHydrated: false };
    state = reviewReducer(state, { type: 'LOAD_REVIEWS', payload: [] });
    assert.equal(state.isHydrated, true);
    assert.equal(state.reviews.length, 0);

    const beforeSample = state;
    state = reviewReducer(state, { type: 'LOAD_SAMPLE_REVIEW' });
    assert.notEqual(state, beforeSample);
    assert.equal(beforeSample.reviews.length, 0);
    assert.equal(state.reviews.length, 1);

    state = reviewReducer(state, {
      type: 'CREATE_REVIEW',
      payload: {
        id: 'rev-uni',
        websiteName: '  University Portal  ',
        targetUrl: ' https://portal.example.edu ',
        auditorName: ' Alex ',
        scopeNotes: ' Login and dashboard ',
      },
    });

    assert.equal(state.reviews.length, 2);
    assert.equal(state.reviews[1].id, 'rev-uni');
    assert.equal(state.reviews[1].websiteName, 'University Portal');
    assert.equal(state.reviews[1].targetUrl, 'https://portal.example.edu');
    assert.equal(state.reviews[1].auditorName, 'Alex');
    assert.equal(state.reviews[1].scopeNotes, 'Login and dashboard');
    assert.equal(Object.keys(state.reviews[1].findings).length, 24);
  });

  it('enforces severity invariants on UPDATE_CRITERION_STATUS and supports RESET/DELETE', () => {
    const { reviewReducer } = reducerModule;

    let state = { reviews: [], isHydrated: true };
    state = reviewReducer(state, {
      type: 'CREATE_REVIEW',
      payload: {
        id: 'rev-1',
        websiteName: 'Test App',
        targetUrl: 'https://test.example',
        auditorName: 'QA Tester',
        scopeNotes: '',
      },
    });

    // Transitioning to fail auto-assigns medium severity
    const beforeFail = state;
    state = reviewReducer(state, {
      type: 'UPDATE_CRITERION_STATUS',
      payload: {
        reviewId: 'rev-1',
        criterionId: 'kb-01',
        updates: { status: 'fail', notes: 'Dropdown unreachable via keyboard' },
      },
    });
    assert.equal(beforeFail.reviews[0].findings['kb-01'].status, 'not_tested');
    assert.equal(state.reviews[0].findings['kb-01'].status, 'fail');
    assert.equal(state.reviews[0].findings['kb-01'].severity, 'medium');

    // Updating severity & evidence preserves fail status
    state = reviewReducer(state, {
      type: 'UPDATE_CRITERION_STATUS',
      payload: {
        reviewId: 'rev-1',
        criterionId: 'kb-01',
        updates: { severity: 'critical', evidence: '<div onclick="open()">Menu</div>' },
      },
    });
    assert.equal(state.reviews[0].findings['kb-01'].severity, 'critical');
    assert.equal(state.reviews[0].findings['kb-01'].evidence, '<div onclick="open()">Menu</div>');

    // Switching away from fail clears severity to null
    state = reviewReducer(state, {
      type: 'UPDATE_CRITERION_STATUS',
      payload: {
        reviewId: 'rev-1',
        criterionId: 'kb-01',
        updates: { status: 'pass' },
      },
    });
    assert.equal(state.reviews[0].findings['kb-01'].status, 'pass');
    assert.equal(state.reviews[0].findings['kb-01'].severity, null);

    // Non-fail status never retains a severity value
    state = reviewReducer(state, {
      type: 'UPDATE_CRITERION_STATUS',
      payload: {
        reviewId: 'rev-1',
        criterionId: 'kb-01',
        updates: { severity: 'high' },
      },
    });
    assert.equal(state.reviews[0].findings['kb-01'].severity, null);

    // RESET_REVIEW resets all findings back to not_tested
    state = reviewReducer(state, {
      type: 'RESET_REVIEW',
      payload: { reviewId: 'rev-1' },
    });
    assert.equal(state.reviews[0].findings['kb-01'].status, 'not_tested');
    assert.equal(state.reviews[0].findings['kb-01'].notes, '');
    assert.equal(state.reviews[0].findings['kb-01'].evidence, '');

    // DELETE_REVIEW removes the review
    state = reviewReducer(state, {
      type: 'DELETE_REVIEW',
      payload: { reviewId: 'rev-1' },
    });
    assert.equal(state.reviews.length, 0);
  });
});

describe('metricCalculations and validation', () => {
  it('computes completion rate, status counts, and severity breakdown accurately', () => {
    const { checklistCriteria, createSampleReview } = sampleModule;
    const { calculateReviewMetrics } = metricsModule;

    const sample = createSampleReview('rev-metrics');
    const metrics = calculateReviewMetrics(sample, checklistCriteria);

    assert.equal(metrics.totalCount, 24);
    assert.equal(metrics.evaluatedCount, metrics.passCount + metrics.failCount + metrics.notApplicableCount);
    assert.equal(metrics.evaluatedCount + metrics.notTestedCount, 24);
    assert.equal(metrics.completionPercentage, Math.round((metrics.evaluatedCount / 24) * 100));
    assert.equal(metrics.failCount, 4);
    assert.deepEqual(metrics.severityCounts, {
      critical: 1,
      high: 1,
      medium: 1,
      low: 1,
    });
  });

  it('filters criteria accurately using combined topic, status, severity, and search', () => {
    const { checklistCriteria, createSampleReview } = sampleModule;
    const { filterCriteria, DEFAULT_FILTERS } = metricsModule;

    const sample = createSampleReview('rev-filter');

    const failedOnly = filterCriteria(checklistCriteria, sample.findings, {
      ...DEFAULT_FILTERS,
      status: 'fail',
    });
    assert.equal(failedOnly.length, 4);

    const combined = filterCriteria(checklistCriteria, sample.findings, {
      ...DEFAULT_FILTERS,
      topic: 'Keyboard Access',
      status: 'fail',
      severity: 'critical',
      search: 'dropdown',
    });
    assert.equal(combined.length, 1);
    assert.equal(combined[0].id, 'kb-01');

    const zeroMatch = filterCriteria(checklistCriteria, sample.findings, {
      ...DEFAULT_FILTERS,
      status: 'pass',
      severity: 'critical',
    });
    assert.equal(zeroMatch.length, 0);
  });

  it('validates review form fields strictly', () => {
    const { validateReviewForm } = metricsModule;

    const invalid = validateReviewForm({
      websiteName: 'A',
      targetUrl: 'not-a-url',
      auditorName: ' ',
      scopeNotes: 'x'.repeat(1001),
    });
    assert.ok(invalid.websiteName);
    assert.ok(invalid.targetUrl);
    assert.ok(invalid.auditorName);
    assert.ok(invalid.scopeNotes);

    const invalidProtocol = validateReviewForm({
      websiteName: 'Portal',
      targetUrl: 'ftp://example.com',
      auditorName: 'Alex',
      scopeNotes: '',
    });
    assert.ok(invalidProtocol.targetUrl);

    const valid = validateReviewForm({
      websiteName: 'University Portal',
      targetUrl: 'https://portal.example.edu',
      auditorName: 'Alex Auditor',
      scopeNotes: 'Homepage and login flow',
    });
    assert.deepEqual(valid, {});
  });
});

describe('exportHelpers', () => {
  it('slugifies website names, builds dated filenames, and creates full JSON payload', () => {
    const { createSampleReview } = sampleModule;
    const { calculateReviewMetrics } = metricsModule;
    const { slugifyWebsiteName, buildExportFilename, buildReviewExportPayload } = exportModule;

    assert.equal(slugifyWebsiteName('Sample Audit: ACME Portal!'), 'sample-audit-acme-portal');
    assert.equal(slugifyWebsiteName('   '), 'audit');
    assert.equal(
      buildExportFilename('University Portal', new Date('2026-12-07T08:00:00Z')),
      'audit-university-portal-2026-12-07.json',
    );

    const sample = createSampleReview('rev-export');
    const metrics = calculateReviewMetrics(sample);
    const payload = buildReviewExportPayload(sample, metrics);

    assert.equal(payload.metadata.id, 'rev-export');
    assert.equal(payload.metadata.websiteName, 'Sample Audit: ACME Portal');
    assert.equal(payload.metrics.failCount, 4);
    assert.equal(payload.findings.length, 24);
    assert.equal(payload.findings.find((f) => f.criterionId === 'kb-01')?.severity, 'critical');
    assert.equal(payload.findings.find((f) => f.criterionId === 'lbl-01')?.severity, null);
  });
});
