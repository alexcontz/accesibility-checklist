import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';
import { createSampleReview } from '../data/sampleReview';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { CreateReviewInput, Finding, Review } from '../types/review';
import {
  createReviewId,
  reviewReducer,
  type ReviewAction,
  type ReviewState,
} from './reviewReducer';

export const REVIEWS_STORAGE_KEY = 'a11y_checklist_reviews_v1';

export interface ReviewContextValue {
  reviews: Review[];
  isHydrated: boolean;
  storageError: string | null;
  clearStorageError: () => void;
  dispatch: Dispatch<ReviewAction>;
  createReview: (input: CreateReviewInput) => string;
  loadSampleReview: () => string;
  updateCriterionStatus: (
    reviewId: string,
    criterionId: string,
    updates: Partial<Finding>,
  ) => void;
  deleteReview: (reviewId: string) => void;
  resetReview: (reviewId: string) => void;
}

const ReviewContext = createContext<ReviewContextValue | null>(null);

function isReviewArray(value: unknown): value is Review[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Review).id === 'string' &&
        typeof (item as Review).websiteName === 'string' &&
        typeof (item as Review).findings === 'object' &&
        (item as Review).findings !== null &&
        !Array.isArray((item as Review).findings),
    )
  );
}

function initReviewState(reviews: Review[]): ReviewState {
  return {
    reviews,
    isHydrated: true,
  };
}

export function ReviewProvider({ children }: { children: ReactNode }) {
  const {
    value: storedReviews,
    setValue: setStoredReviews,
    error: storageError,
    clearError: clearStorageError,
  } = useLocalStorage<Review[]>(REVIEWS_STORAGE_KEY, [], isReviewArray);

  const [state, dispatch] = useReducer(
    reviewReducer,
    storedReviews,
    initReviewState,
  );

  useEffect(() => {
    if (state.reviews !== storedReviews) {
      setStoredReviews(state.reviews);
    }
  }, [state.reviews, storedReviews, setStoredReviews]);

  const createReview = useCallback((input: CreateReviewInput): string => {
    const id = createReviewId();
    dispatch({ type: 'CREATE_REVIEW', payload: { ...input, id } });
    return id;
  }, []);

  const loadSampleReview = useCallback((): string => {
    const sample = createSampleReview(createReviewId('rev-sample'));
    dispatch({ type: 'LOAD_SAMPLE_REVIEW', payload: sample });
    return sample.id;
  }, []);

  const updateCriterionStatus = useCallback(
    (reviewId: string, criterionId: string, updates: Partial<Finding>) => {
      dispatch({
        type: 'UPDATE_CRITERION_STATUS',
        payload: { reviewId, criterionId, updates },
      });
    },
    [],
  );

  const deleteReview = useCallback((reviewId: string) => {
    dispatch({ type: 'DELETE_REVIEW', payload: { reviewId } });
  }, []);

  const resetReview = useCallback((reviewId: string) => {
    dispatch({ type: 'RESET_REVIEW', payload: { reviewId } });
  }, []);

  const contextValue = useMemo<ReviewContextValue>(
    () => ({
      reviews: state.reviews,
      isHydrated: state.isHydrated,
      storageError,
      clearStorageError,
      dispatch,
      createReview,
      loadSampleReview,
      updateCriterionStatus,
      deleteReview,
      resetReview,
    }),
    [
      state.reviews,
      state.isHydrated,
      storageError,
      clearStorageError,
      createReview,
      loadSampleReview,
      updateCriterionStatus,
      deleteReview,
      resetReview,
    ],
  );

  return (
    <ReviewContext.Provider value={contextValue}>
      {children}
    </ReviewContext.Provider>
  );
}

// oxlint-disable-next-line react/only-export-components
export function useReviews(): ReviewContextValue {
  const context = useContext(ReviewContext);
  if (!context) {
    throw new Error('useReviews must be used within a ReviewProvider');
  }
  return context;
}
