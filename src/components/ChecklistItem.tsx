import {
  Box,
  Card,
  CardContent,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import type {
  ChecklistCriterion,
  Finding,
  SeverityLevel,
} from '../types/review';
import { SeverityBadge } from './SeverityBadge';
import { StatusButtonGroup } from './StatusButtonGroup';

const SEVERITY_OPTIONS: { value: SeverityLevel; label: string }[] = [
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

export interface ChecklistItemProps {
  criterion: ChecklistCriterion;
  finding: Finding;
  onChange: (updates: Partial<Finding>) => void;
}

export function ChecklistItem({
  criterion,
  finding,
  onChange,
}: ChecklistItemProps) {
  const isFail = finding.status === 'fail';
  const showDetails = finding.status !== 'not_tested';

  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            flexWrap="wrap"
            useFlexGap
          >
            <Chip
              size="small"
              label={`WCAG ${criterion.wcagCriterion} (${criterion.wcagLevel})`}
              variant="outlined"
              color="primary"
            />
            <Chip size="small" label={criterion.topic} variant="outlined" />
            {isFail && finding.severity && (
              <SeverityBadge severity={finding.severity} />
            )}
          </Stack>

          <Box>
            <Typography variant="h3" component="h3" gutterBottom>
              {criterion.title}
            </Typography>
            <Typography variant="body2" color="text.primary" sx={{ mb: 0.75 }}>
              {criterion.description}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>How to check:</strong> {criterion.guidance}
            </Typography>
          </Box>

          <StatusButtonGroup
            status={finding.status}
            criterionTitle={criterion.title}
            onChange={(status) => onChange({ status })}
          />

          {showDetails && (
            <Stack spacing={1.5} sx={{ pt: 1, borderTop: 1, borderColor: 'divider' }}>
              {isFail && (
                <FormControl size="small" sx={{ maxWidth: { sm: 240 } }}>
                  <InputLabel id={`severity-label-${criterion.id}`}>
                    Severity
                  </InputLabel>
                  <Select
                    labelId={`severity-label-${criterion.id}`}
                    id={`severity-${criterion.id}`}
                    label="Severity"
                    value={finding.severity ?? 'medium'}
                    onChange={(e) =>
                      onChange({ severity: e.target.value as SeverityLevel })
                    }
                  >
                    {SEVERITY_OPTIONS.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}

              <TextField
                id={`notes-${criterion.id}`}
                label="Audit Notes"
                placeholder="Record observations, affected components, or user impact..."
                value={finding.notes}
                onChange={(e) => onChange({ notes: e.target.value })}
                multiline
                minRows={2}
                fullWidth
              />

              <TextField
                id={`evidence-${criterion.id}`}
                label="Text-Only Evidence"
                placeholder="Paste HTML snippet, CSS selector, reproduction steps, or reference URL..."
                helperText="Text only (snippets, selectors, steps, or URLs) — no file or image uploads."
                value={finding.evidence}
                onChange={(e) => onChange({ evidence: e.target.value })}
                multiline
                minRows={2}
                fullWidth
              />
            </Stack>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
