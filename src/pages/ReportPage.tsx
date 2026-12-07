import {
  ArrowBack as ArrowBackIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
} from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Paper,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { MetricCards } from '../components/MetricCards';
import { SeverityBadge } from '../components/SeverityBadge';
import { useReviews } from '../context/ReviewContext';
import { checklistCriteria, createEmptyFinding } from '../data/sampleReview';
import { useReviewMetrics } from '../hooks/useReviewMetrics';
import type { FindingStatus } from '../types/review';
import { downloadReviewJson } from '../utils/exportHelpers';

const STATUS_LABELS: Record<
  FindingStatus,
  { label: string; color: 'success' | 'error' | 'default' | 'info' }
> = {
  pass: { label: 'Pass', color: 'success' },
  fail: { label: 'Fail', color: 'error' },
  not_applicable: { label: 'Not Applicable', color: 'default' },
  not_tested: { label: 'Not Tested', color: 'info' },
};

export function ReportPage() {
  const { id } = useParams<{ id: string }>();
  const { reviews } = useReviews();
  const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
  const review = reviews.find((item) => item.id === id);
  const { metrics } = useReviewMetrics(review);

  useEffect(() => {
    document.title = review
      ? `Report: ${review.websiteName} — Accessibility Checklist Manager`
      : 'Audit Report Not Found — Accessibility Checklist Manager';
  }, [review]);

  if (!review || !metrics) {
    return (
      <Stack spacing={3}>
        <Typography variant="h1" component="h1">
          Audit Report Not Found
        </Typography>
        <EmptyState
          title="We could not find that accessibility report"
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

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1.5}
        className="no-print"
      >
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Button
            component={RouterLink}
            to={`/reviews/${review.id}`}
            variant="outlined"
            startIcon={<ArrowBackIcon aria-hidden="true" />}
          >
            Back to Workspace
          </Button>
          <Button component={RouterLink} to="/" variant="text">
            Dashboard
          </Button>
        </Stack>

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Button
            type="button"
            variant="outlined"
            startIcon={<DownloadIcon aria-hidden="true" />}
            onClick={() => {
              const filename = downloadReviewJson(review, metrics);
              setSnackbarMessage(`Downloaded ${filename}`);
            }}
          >
            Download JSON
          </Button>
          <Button
            type="button"
            variant="contained"
            startIcon={<PrintIcon aria-hidden="true" />}
            onClick={() => window.print()}
          >
            Print / Save PDF
          </Button>
        </Stack>
      </Stack>

      <Card>
        <CardContent>
          <Stack spacing={1}>
            <Typography variant="h1" component="h1">
              Accessibility Audit Report: {review.websiteName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Target URL:</strong> {review.targetUrl}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Auditor:</strong> {review.auditorName} ·{' '}
              <strong>Created:</strong> {new Date(review.createdAt).toLocaleString()} ·{' '}
              <strong>Updated:</strong> {new Date(review.updatedAt).toLocaleString()}
            </Typography>
            {review.scopeNotes && (
              <Typography variant="body2" color="text.secondary">
                <strong>Scope Notes:</strong> {review.scopeNotes}
              </Typography>
            )}
          </Stack>
        </CardContent>
      </Card>

      <MetricCards metrics={metrics} />

      <Box component="section" aria-labelledby="itemized-findings-heading">
        <Typography
          id="itemized-findings-heading"
          variant="h2"
          component="h2"
          gutterBottom
        >
          Itemized Findings
        </Typography>

        <TableContainer component={Paper} variant="outlined">
          <Table size="small" aria-label="Itemized accessibility findings">
            <TableHead>
              <TableRow>
                <TableCell component="th" scope="col">
                  Criterion
                </TableCell>
                <TableCell component="th" scope="col">
                  Topic
                </TableCell>
                <TableCell component="th" scope="col">
                  Status
                </TableCell>
                <TableCell component="th" scope="col">
                  Severity
                </TableCell>
                <TableCell component="th" scope="col">
                  Notes &amp; Evidence
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {checklistCriteria.map((criterion) => {
                const finding = review.findings[criterion.id] ?? createEmptyFinding();
                const statusInfo = STATUS_LABELS[finding.status];

                return (
                  <TableRow key={criterion.id} sx={{ verticalAlign: 'top' }}>
                    <TableCell sx={{ minWidth: 220 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {criterion.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        WCAG {criterion.wcagCriterion} (Level {criterion.wcagLevel})
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      {criterion.topic}
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      <Chip
                        size="small"
                        label={statusInfo.label}
                        color={statusInfo.color}
                        variant={finding.status === 'fail' ? 'filled' : 'outlined'}
                      />
                    </TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      {finding.status === 'fail' && finding.severity ? (
                        <SeverityBadge severity={finding.severity} />
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          —
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell sx={{ minWidth: 240 }}>
                      {finding.notes || finding.evidence ? (
                        <Stack spacing={0.5}>
                          {finding.notes && (
                            <Typography variant="body2">{finding.notes}</Typography>
                          )}
                          {finding.evidence && (
                            <Typography
                              variant="caption"
                              component="pre"
                              sx={{
                                m: 0,
                                p: 0.75,
                                bgcolor: 'background.default',
                                borderRadius: 1,
                                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                                whiteSpace: 'pre-wrap',
                                wordBreak: 'break-word',
                              }}
                            >
                              {finding.evidence}
                            </Typography>
                          )}
                        </Stack>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          —
                        </Typography>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <Snackbar
        open={snackbarMessage !== null}
        autoHideDuration={3500}
        onClose={() => setSnackbarMessage(null)}
        message={snackbarMessage}
        className="no-print"
      />
    </Stack>
  );
}
