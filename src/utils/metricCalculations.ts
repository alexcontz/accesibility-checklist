import { checklistCriteria, createEmptyFinding } from '../data/sampleReview';
import type {
  ChecklistCriterion,
  ChecklistFilters,
  CreateReviewInput,
  Finding,
  Review,
  ReviewMetrics,
  SeverityLevel,
} from '../types/review';

export const DEFAULT_FILTERS: ChecklistFilters = {
  search: '',
  topic: 'all',
  status: 'all',
  severity: 'all',
};

export type ReviewFormErrors = Partial<Record<keyof CreateReviewInput, string>>;

export function calculateReviewMetrics(
  review: Review,
  criteria: ChecklistCriterion[] = checklistCriteria,
): ReviewMetrics {
  let passCount = 0;
  let failCount = 0;
  let notApplicableCount = 0;
  let notTestedCount = 0;

  const severityCounts: Record<SeverityLevel, number> = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };

  for (const criterion of criteria) {
    const finding = review.findings[criterion.id] ?? createEmptyFinding();

    switch (finding.status) {
      case 'pass':
        passCount += 1;
        break;
      case 'fail':
        failCount += 1;
        if (finding.severity) {
          severityCounts[finding.severity] += 1;
        }
        break;
      case 'not_applicable':
        notApplicableCount += 1;
        break;
      case 'not_tested':
        notTestedCount += 1;
        break;
    }
  }

  const totalCount = criteria.length;
  const evaluatedCount = passCount + failCount + notApplicableCount;
  const completionPercentage =
    totalCount === 0 ? 0 : Math.round((evaluatedCount / totalCount) * 100);

  return {
    totalCount,
    evaluatedCount,
    passCount,
    failCount,
    notApplicableCount,
    notTestedCount,
    completionPercentage,
    severityCounts,
  };
}

export function filterCriteria(
  criteria: ChecklistCriterion[],
  findings: Record<string, Finding>,
  filters: ChecklistFilters,
): ChecklistCriterion[] {
  const query = filters.search.trim().toLowerCase();

  return criteria.filter((criterion) => {
    const finding = findings[criterion.id] ?? createEmptyFinding();

    if (filters.topic !== 'all' && criterion.topic !== filters.topic) {
      return false;
    }

    if (filters.status !== 'all' && finding.status !== filters.status) {
      return false;
    }

    if (
      filters.severity !== 'all' &&
      (finding.status !== 'fail' || finding.severity !== filters.severity)
    ) {
      return false;
    }

    if (query !== '') {
      const haystack = [
        criterion.title,
        criterion.description,
        criterion.wcagCriterion,
        finding.notes,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });
}

export function validateReviewForm(input: CreateReviewInput): ReviewFormErrors {
  const errors: ReviewFormErrors = {};

  const websiteName = input.websiteName.trim();
  if (websiteName.length < 2) {
    errors.websiteName = 'Website name must be at least 2 characters.';
  } else if (websiteName.length > 100) {
    errors.websiteName = 'Website name must be 100 characters or fewer.';
  }

  const targetUrl = input.targetUrl.trim();
  if (!targetUrl) {
    errors.targetUrl = 'Target URL is required.';
  } else {
    try {
      const parsed = new URL(targetUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.targetUrl = 'URL must start with http:// or https://.';
      }
    } catch {
      errors.targetUrl = 'Enter a valid URL (for example, https://example.com).';
    }
  }

  const auditorName = input.auditorName.trim();
  if (auditorName.length < 2) {
    errors.auditorName = 'Auditor name must be at least 2 characters.';
  } else if (auditorName.length > 80) {
    errors.auditorName = 'Auditor name must be 80 characters or fewer.';
  }

  if (input.scopeNotes.length > 1000) {
    errors.scopeNotes = 'Scope notes must be 1000 characters or fewer.';
  }

  return errors;
}
