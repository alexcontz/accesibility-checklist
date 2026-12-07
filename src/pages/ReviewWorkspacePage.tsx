import {
  ArrowBack as ArrowBackIcon,
  Assessment as AssessmentIcon,
  RestartAlt as RestartAltIcon,
} from '@mui/icons-material';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { ChecklistItem } from '../components/ChecklistItem';
import { EmptyState } from '../components/EmptyState';
import { FilterBar } from '../components/FilterBar';
import { MetricCards } from '../components/MetricCards';
import { useReviews } from '../context/ReviewContext';
import { checklistCriteria, createEmptyFinding } from '../data/sampleReview';
import { useReviewMetrics } from '../hooks/useReviewMetrics';
import type { ChecklistFilters, ChecklistTopic } from '../types/review';
import { DEFAULT_FILTERS } from '../utils/metricCalculations';

const TOPIC_ORDER: ChecklistTopic[] = [
  'Labels & Names',
  'Keyboard Access',
  'Contrast & Color',
  'Headings & Structure',
  'Forms & Feedback',
  'Alternative Text',
];

export function ReviewWorkspacePage() {
  const { id } = useParams<{ id: string }>();
  const { reviews, updateCriterionStatus, resetReview } = useReviews();
  const [filters, setFilters] = useState<ChecklistFilters>(DEFAULT_FILTERS);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);

  const review = reviews.find((item) => item.id === id);
  const { metrics, filteredCriteria } = useReviewMetrics(review, filters);

  useEffect(() => {
    document.title = review
      ? `${review.websiteName} — Accessibility Checklist Manager`
      : 'Audit Not Found — Accessibility Checklist Manager';
  }, [review]);

  const groupedByTopic = useMemo(() => {
    if (!review) {
      return [];
    }

    return TOPIC_ORDER.map((topic) => {
      const items = filteredCriteria.filter((criterion) => criterion.topic === topic);
      const topicCriteria = checklistCriteria.filter((criterion) => criterion.topic === topic);
      const evaluatedInTopic = topicCriteria.filter((criterion) => {
        const finding = review.findings[criterion.id];
        return finding && finding.status !== 'not_tested';
      }).length;

      return {
        topic,
        items,
        evaluatedInTopic,
        totalInTopic: topicCriteria.length,
      };
    }).filter((group) => group.items.length > 0);
  }, [filteredCriteria, review]);

  if (!review || !metrics) {
    return (
      <Stack spacing={3}>
        <Typography variant="h1" component="h1">
          Audit Not Found
        </Typography>
        <EmptyState
          title="We could not find that accessibility audit"
          description="The audit may have been deleted or the URL may be invalid."
          actions={
            <Button
              component={RouterLink}
              to="/"
              variant="contained"
              startIcon={<ArrowBackIcon aria-hidden="true" />}
            >
              Back to Dashboard
            </Button>
          }
        />
      </Stack>
    );
  }

  const handleConfirmReset = () => {
    resetReview(review.id);
    setConfirmResetOpen(false);
    setSnackbarMessage('All criteria reset to Not Tested.');
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', md: 'flex-end' }}
        spacing={2}
      >
        <Box>
          <Button
            component={RouterLink}
            to="/"
            variant="text"
            startIcon={<ArrowBackIcon aria-hidden="true" />}
            sx={{ mb: 1, pl: 0 }}
          >
            Back to Dashboard
          </Button>
          <Typography variant="h1" component="h1" gutterBottom>
            {review.websiteName}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {review.targetUrl} · Auditor: {review.auditorName}
          </Typography>
          {review.scopeNotes && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              <strong>Scope:</strong> {review.scopeNotes}
            </Typography>
          )}
        </Box>

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Button
            type="button"
            variant="outlined"
            color="secondary"
            startIcon={<RestartAltIcon aria-hidden="true" />}
            onClick={() => setConfirmResetOpen(true)}
          >
            Reset Checks
          </Button>
          <Button
            component={RouterLink}
            to={`/reviews/${review.id}/report`}
            variant="contained"
            startIcon={<AssessmentIcon aria-hidden="true" />}
          >
            View Report
          </Button>
        </Stack>
      </Stack>

      <MetricCards metrics={metrics} />

      <FilterBar
        filters={filters}
        onChange={setFilters}
        onClear={() => setFilters(DEFAULT_FILTERS)}
        visibleCount={filteredCriteria.length}
        totalCount={checklistCriteria.length}
      />

      {groupedByTopic.length === 0 ? (
        <EmptyState
          title="No criteria match your filters"
          description="Try broadening your search keyword or clearing one or more active filters."
          actions={
            <Button
              type="button"
              variant="outlined"
              onClick={() => setFilters(DEFAULT_FILTERS)}
            >
              Clear All Filters
            </Button>
          }
        />
      ) : (
        <Stack spacing={4}>
          {groupedByTopic.map(({ topic, items, evaluatedInTopic, totalInTopic }) => (
            <Box
              key={topic}
              component="section"
              aria-labelledby={`topic-heading-${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="baseline"
                flexWrap="wrap"
                gap={1}
                sx={{ mb: 2 }}
              >
                <Typography
                  id={`topic-heading-${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  variant="h2"
                  component="h2"
                >
                  {topic}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {evaluatedInTopic} / {totalInTopic} evaluated
                </Typography>
              </Stack>

              <Stack spacing={2}>
                {items.map((criterion) => (
                  <ChecklistItem
                    key={criterion.id}
                    criterion={criterion}
                    finding={review.findings[criterion.id] ?? createEmptyFinding()}
                    onChange={(updates) =>
                      updateCriterionStatus(review.id, criterion.id, updates)
                    }
                  />
                ))}
              </Stack>
            </Box>
          ))}
        </Stack>
      )}

      <Dialog
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        aria-labelledby="reset-audit-dialog-title"
      >
        <DialogTitle id="reset-audit-dialog-title">Reset All Checks?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Reset every criterion in &ldquo;{review.websiteName}&rdquo; back to Not Tested and
            clear all recorded severities, notes, and evidence?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button type="button" onClick={() => setConfirmResetOpen(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            color="error"
            variant="contained"
            onClick={handleConfirmReset}
          >
            Reset Checks
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarMessage !== null}
        autoHideDuration={3000}
        onClose={() => setSnackbarMessage(null)}
        message={snackbarMessage}
      />
    </Stack>
  );
}
