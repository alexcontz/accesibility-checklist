import {
  createEmptyFinding,
  createEmptyFindings,
  createSampleReview,
} from '../data/sampleReview';
import type { CreateReviewInput, Finding, Review } from '../types/review';

export interface ReviewState {
  reviews: Review[];
  isHydrated: boolean;
}

export type ReviewAction =
  | { type: 'LOAD_REVIEWS'; payload: Review[] }
  | { type: 'LOAD_SAMPLE_REVIEW'; payload?: Review }
  | { type: 'CREATE_REVIEW'; payload: CreateReviewInput & { id?: string } }
  | {
      type: 'UPDATE_CRITERION_STATUS';
      payload: {
        reviewId: string;
        criterionId: string;
        updates: Partial<Finding>;
      };
    }
  | { type: 'DELETE_REVIEW'; payload: { reviewId: string } }
  | { type: 'RESET_REVIEW'; payload: { reviewId: string } };

export function createReviewId(prefix = 'rev'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function reviewReducer(
  state: ReviewState,
  action: ReviewAction,
): ReviewState {
  switch (action.type) {
    case 'LOAD_REVIEWS':
      return {
        reviews: action.payload,
        isHydrated: true,
      };

    case 'LOAD_SAMPLE_REVIEW': {
      const sampleReview = action.payload ?? createSampleReview(createReviewId('rev-sample'));
      return {
        ...state,
        reviews: [...state.reviews, sampleReview],
      };
    }

    case 'CREATE_REVIEW': {
      const now = new Date().toISOString();
      const newReview: Review = {
        id: action.payload.id ?? createReviewId(),
        websiteName: action.payload.websiteName.trim(),
        targetUrl: action.payload.targetUrl.trim(),
        auditorName: action.payload.auditorName.trim(),
        scopeNotes: action.payload.scopeNotes.trim(),
        createdAt: now,
        updatedAt: now,
        findings: createEmptyFindings(),
      };

      return {
        ...state,
        reviews: [...state.reviews, newReview],
      };
    }

    case 'UPDATE_CRITERION_STATUS': {
      const { reviewId, criterionId, updates } = action.payload;
      const now = new Date().toISOString();

      return {
        ...state,
        reviews: state.reviews.map((review) => {
          if (review.id !== reviewId) {
            return review;
          }

          const currentFinding = review.findings[criterionId] ?? createEmptyFinding();
          const nextStatus = updates.status ?? currentFinding.status;
          const nextSeverity =
            nextStatus === 'fail'
              ? (updates.severity ?? currentFinding.severity ?? 'medium')
              : null;

          const nextFinding: Finding = {
            status: nextStatus,
            severity: nextSeverity,
            notes: updates.notes ?? currentFinding.notes,
            evidence: updates.evidence ?? currentFinding.evidence,
          };

          return {
            ...review,
            updatedAt: now,
            findings: {
              ...review.findings,
              [criterionId]: nextFinding,
            },
          };
        }),
      };
    }

    case 'DELETE_REVIEW':
      return {
        ...state,
        reviews: state.reviews.filter(
          (review) => review.id !== action.payload.reviewId,
        ),
      };

    case 'RESET_REVIEW': {
      const now = new Date().toISOString();

      return {
        ...state,
        reviews: state.reviews.map((review) =>
          review.id === action.payload.reviewId
            ? {
                ...review,
                updatedAt: now,
                findings: createEmptyFindings(),
              }
            : review,
        ),
      };
    }

    default:
      return state;
  }
}
