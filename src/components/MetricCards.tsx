import { Box, Card, CardContent, LinearProgress, Stack, Typography } from '@mui/material';
import type { ReviewMetrics, SeverityLevel } from '../types/review';
import { SeverityBadge } from './SeverityBadge';

const SEVERITY_ORDER: SeverityLevel[] = ['critical', 'high', 'medium', 'low'];

export interface MetricCardsProps {
  metrics: ReviewMetrics;
}

export function MetricCards({ metrics }: MetricCardsProps) {
  return (
    <Box component="section" aria-label="Audit metrics">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Audit progress: ${metrics.completionPercentage}% complete, ${metrics.evaluatedCount} of ${metrics.totalCount} criteria evaluated, ${metrics.failCount} failures.`}
      </div>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          gap: 2,
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Completion
            </Typography>
            <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>
              {metrics.completionPercentage}%
            </Typography>
            <LinearProgress
              variant="determinate"
              value={metrics.completionPercentage}
              aria-label="Audit completion progress"
              sx={{ mt: 1.5, height: 8, borderRadius: 4 }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Evaluated
            </Typography>
            <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>
              {metrics.evaluatedCount} / {metrics.totalCount}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              {metrics.notTestedCount} not tested
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Failures
            </Typography>
            <Typography
              variant="h4"
              component="p"
              color={metrics.failCount > 0 ? 'error.main' : 'text.primary'}
              sx={{ fontWeight: 700 }}
            >
              {metrics.failCount}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              {metrics.passCount} pass · {metrics.notApplicableCount} N/A
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Severity Breakdown
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mt: 0.5 }}>
              {SEVERITY_ORDER.map((level) => (
                <SeverityBadge
                  key={level}
                  severity={level}
                  count={metrics.severityCounts[level]}
                />
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
