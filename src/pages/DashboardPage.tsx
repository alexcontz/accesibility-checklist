import {
  Add as AddIcon,
  Assessment as AssessmentIcon,
  AutoAwesome as AutoAwesomeIcon,
  Checklist as ChecklistIcon,
  DeleteOutline as DeleteOutlineIcon,
  OpenInNew as OpenInNewIcon,
} from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  LinearProgress,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { SeverityBadge } from '../components/SeverityBadge';
import { useReviews } from '../context/ReviewContext';
import type { Review, SeverityLevel } from '../types/review';
import { calculateReviewMetrics } from '../utils/metricCalculations';

const SEVERITY_ORDER: SeverityLevel[] = ['critical', 'high', 'medium', 'low'];

export function DashboardPage() {
  const { reviews, loadSampleReview, deleteReview } = useReviews();
  const [search, setSearch] = useState('');
  const [pendingDelete, setPendingDelete] = useState<Review | null>(null);
  const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Dashboard — Accessibility Checklist Manager';
  }, []);

  const reviewSummaries = useMemo(
    () =>
      reviews.map((review) => ({
        review,
        metrics: calculateReviewMetrics(review),
      })),
    [reviews],
  );

  const filteredSummaries = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return reviewSummaries;
    }

    return reviewSummaries.filter(({ review }) =>
      [review.websiteName, review.targetUrl, review.auditorName]
        .join(' ')
        .toLowerCase()
        .includes(query),
    );
  }, [reviewSummaries, search]);

  const overview = useMemo(() => {
    const totalAudits = reviewSummaries.length;
    if (totalAudits === 0) {
      return { totalAudits: 0, averageCompletion: 0, totalFailures: 0 };
    }

    const totalCompletion = reviewSummaries.reduce(
      (sum, item) => sum + item.metrics.completionPercentage,
      0,
    );
    const totalFailures = reviewSummaries.reduce(
      (sum, item) => sum + item.metrics.failCount,
      0,
    );

    return {
      totalAudits,
      averageCompletion: Math.round(totalCompletion / totalAudits),
      totalFailures,
    };
  }, [reviewSummaries]);

  const handleLoadSample = () => {
    loadSampleReview();
    setSnackbarMessage('Sample audit "ACME Portal" loaded.');
  };

  const handleConfirmDelete = () => {
    if (!pendingDelete) {
      return;
    }
    deleteReview(pendingDelete.id);
    setSnackbarMessage(`Deleted audit "${pendingDelete.websiteName}".`);
    setPendingDelete(null);
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
      >
        <Box>
          <Typography variant="h1" component="h1" gutterBottom>
            Accessibility Audits
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage manual WCAG evaluations, record text-only evidence, and export reports.
          </Typography>
        </Box>

        {reviews.length > 0 && (
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Button
              type="button"
              variant="outlined"
              startIcon={<AutoAwesomeIcon aria-hidden="true" />}
              onClick={handleLoadSample}
            >
              Load Sample Audit
            </Button>
            <Button
              component={RouterLink}
              to="/reviews/new"
              variant="contained"
              startIcon={<AddIcon aria-hidden="true" />}
            >
              Create New Audit
            </Button>
          </Stack>
        )}
      </Stack>

      {reviews.length === 0 ? (
        <EmptyState
          icon={<ChecklistIcon sx={{ fontSize: 48 }} />}
          title="No accessibility audits yet"
          description="Start a new manual WCAG audit from scratch, or load a pre-filled sample audit to explore the workspace and report views."
          actions={
            <>
              <Button
                component={RouterLink}
                to="/reviews/new"
                variant="contained"
                startIcon={<AddIcon aria-hidden="true" />}
              >
                Create New Audit
              </Button>
              <Button
                type="button"
                variant="outlined"
                startIcon={<AutoAwesomeIcon aria-hidden="true" />}
                onClick={handleLoadSample}
              >
                Load Sample Audit
              </Button>
            </>
          }
        />
      ) : (
        <>
          <Box
            component="section"
            aria-label="Dashboard overview"
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
              gap: 2,
            }}
          >
            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Total Audits
                </Typography>
                <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>
                  {overview.totalAudits}
                </Typography>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Average Completion
                </Typography>
                <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>
                  {overview.averageCompletion}%
                </Typography>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Open Failures
                </Typography>
                <Typography
                  variant="h4"
                  component="p"
                  color={overview.totalFailures > 0 ? 'error.main' : 'text.primary'}
                  sx={{ fontWeight: 700 }}
                >
                  {overview.totalFailures}
                </Typography>
              </CardContent>
            </Card>
          </Box>

          <Stack spacing={2} component="section" aria-label="Saved audits">
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'stretch', sm: 'center' }}
              spacing={1.5}
            >
              <Typography variant="h2" component="h2">
                Saved Audits
              </Typography>
              <TextField
                id="dashboard-search"
                label="Search saved audits"
                placeholder="Website, URL, or auditor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ minWidth: { sm: 280 } }}
              />
            </Stack>

            <Typography variant="body2" color="text.secondary" aria-live="polite">
              Showing {filteredSummaries.length} of {reviews.length} saved{' '}
              {reviews.length === 1 ? 'audit' : 'audits'}
            </Typography>

            {filteredSummaries.length === 0 ? (
              <EmptyState
                title="No matching audits"
                description="No saved audits match your search query."
                actions={
                  <Button
                    type="button"
                    variant="outlined"
                    onClick={() => setSearch('')}
                  >
                    Clear Search
                  </Button>
                }
              />
            ) : (
              <Stack spacing={2}>
                {filteredSummaries.map(({ review, metrics }) => (
                  <Card key={review.id}>
                    <CardContent>
                      <Stack spacing={2}>
                        <Stack
                          direction={{ xs: 'column', md: 'row' }}
                          justifyContent="space-between"
                          alignItems={{ xs: 'flex-start', md: 'center' }}
                          spacing={1}
                        >
                          <Box>
                            <Typography variant="h3" component="h3">
                              {review.websiteName}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {review.targetUrl} · Auditor: {review.auditorName}
                            </Typography>
                          </Box>

                          <Typography variant="body2" color="text.secondary">
                            Updated {new Date(review.updatedAt).toLocaleDateString()}
                          </Typography>
                        </Stack>

                        <Box>
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{ mb: 0.75 }}
                          >
                            <Typography variant="body2" color="text.secondary">
                              {metrics.evaluatedCount} / {metrics.totalCount} criteria evaluated (
                              {metrics.completionPercentage}%)
                            </Typography>
                            <Typography
                              variant="body2"
                              color={metrics.failCount > 0 ? 'error.main' : 'text.secondary'}
                              sx={{ fontWeight: 600 }}
                            >
                              {metrics.failCount}{' '}
                              {metrics.failCount === 1 ? 'failure' : 'failures'}
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={metrics.completionPercentage}
                            aria-label={`Completion progress for ${review.websiteName}`}
                            sx={{ height: 8, borderRadius: 4 }}
                          />
                        </Box>

                        {metrics.failCount > 0 && (
                          <Stack direction="row" flexWrap="wrap" gap={0.75}>
                            {SEVERITY_ORDER.filter(
                              (level) => metrics.severityCounts[level] > 0,
                            ).map((level) => (
                              <SeverityBadge
                                key={level}
                                severity={level}
                                count={metrics.severityCounts[level]}
                              />
                            ))}
                          </Stack>
                        )}

                        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                          <Button
                            component={RouterLink}
                            to={`/reviews/${review.id}`}
                            variant="contained"
                            size="small"
                            startIcon={<OpenInNewIcon aria-hidden="true" />}
                          >
                            Open Workspace
                          </Button>
                          <Button
                            component={RouterLink}
                            to={`/reviews/${review.id}/report`}
                            variant="outlined"
                            size="small"
                            startIcon={<AssessmentIcon aria-hidden="true" />}
                          >
                            View Report
                          </Button>
                          <Button
                            type="button"
                            variant="outlined"
                            color="error"
                            size="small"
                            startIcon={<DeleteOutlineIcon aria-hidden="true" />}
                            onClick={() => setPendingDelete(review)}
                          >
                            Delete
                          </Button>
                        </Stack>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            )}
          </Stack>
        </>
      )}

      <Dialog
        open={pendingDelete !== null}
        onClose={() => setPendingDelete(null)}
        aria-labelledby="delete-audit-dialog-title"
      >
        <DialogTitle id="delete-audit-dialog-title">Delete Audit?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Permanently remove &ldquo;{pendingDelete?.websiteName}&rdquo; and all of its
            recorded findings from local storage? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button type="button" onClick={() => setPendingDelete(null)}>
            Cancel
          </Button>
          <Button
            type="button"
            color="error"
            variant="contained"
            onClick={handleConfirmDelete}
          >
            Delete Audit
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarMessage !== null}
        autoHideDuration={3500}
        onClose={() => setSnackbarMessage(null)}
        message={snackbarMessage}
      />
    </Stack>
  );
}
