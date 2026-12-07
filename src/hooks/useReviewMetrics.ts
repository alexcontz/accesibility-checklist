import { useMemo } from 'react';
import { checklistCriteria } from '../data/sampleReview';
import type {
  ChecklistCriterion,
  ChecklistFilters,
  Review,
  ReviewMetrics,
} from '../types/review';
import {
  calculateReviewMetrics,
  DEFAULT_FILTERS,
  filterCriteria,
} from '../utils/metricCalculations';

export interface UseReviewMetricsResult {
  metrics: ReviewMetrics | null;
  filteredCriteria: ChecklistCriterion[];
}

export function useReviewMetrics(
  review: Review | undefined,
  filters: ChecklistFilters = DEFAULT_FILTERS,
): UseReviewMetricsResult {
  const metrics = useMemo(
    () => (review ? calculateReviewMetrics(review, checklistCriteria) : null),
    [review],
  );

  const filteredCriteria = useMemo(
    () =>
      review
        ? filterCriteria(checklistCriteria, review.findings, filters)
        : [],
    [review, filters],
  );

  return { metrics, filteredCriteria };
}
