import { Clear as ClearIcon } from '@mui/icons-material';
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import type {
  ChecklistFilters,
  ChecklistTopic,
  FindingStatus,
  SeverityLevel,
} from '../types/review';

const TOPICS: ChecklistTopic[] = [
  'Labels & Names',
  'Keyboard Access',
  'Contrast & Color',
  'Headings & Structure',
  'Forms & Feedback',
  'Alternative Text',
];

const STATUSES: { value: FindingStatus; label: string }[] = [
  { value: 'pass', label: 'Pass' },
  { value: 'fail', label: 'Fail' },
  { value: 'not_applicable', label: 'Not Applicable' },
  { value: 'not_tested', label: 'Not Tested' },
];

const SEVERITIES: { value: SeverityLevel; label: string }[] = [
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

export interface FilterBarProps {
  filters: ChecklistFilters;
  onChange: (next: ChecklistFilters) => void;
  onClear: () => void;
  visibleCount: number;
  totalCount: number;
}

export function FilterBar({
  filters,
  onChange,
  onClear,
  visibleCount,
  totalCount,
}: FilterBarProps) {
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.topic !== 'all' ||
    filters.status !== 'all' ||
    filters.severity !== 'all';

  return (
    <Paper variant="outlined" sx={{ p: 2 }} className="no-print">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: '2fr 1fr 1fr 1fr auto',
          },
          gap: 1.5,
          alignItems: 'center',
        }}
      >
        <TextField
          id="filter-search"
          label="Search criteria"
          placeholder="Title, description, or notes..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          fullWidth
        />

        <FormControl size="small" fullWidth>
          <InputLabel id="filter-topic-label">Topic</InputLabel>
          <Select
            labelId="filter-topic-label"
            id="filter-topic"
            label="Topic"
            value={filters.topic}
            onChange={(e) =>
              onChange({
                ...filters,
                topic: e.target.value as ChecklistTopic | 'all',
              })
            }
          >
            <MenuItem value="all">All Topics</MenuItem>
            {TOPICS.map((topic) => (
              <MenuItem key={topic} value={topic}>
                {topic}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" fullWidth>
          <InputLabel id="filter-status-label">Status</InputLabel>
          <Select
            labelId="filter-status-label"
            id="filter-status"
            label="Status"
            value={filters.status}
            onChange={(e) =>
              onChange({
                ...filters,
                status: e.target.value as FindingStatus | 'all',
              })
            }
          >
            <MenuItem value="all">All Statuses</MenuItem>
            {STATUSES.map((status) => (
              <MenuItem key={status.value} value={status.value}>
                {status.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" fullWidth>
          <InputLabel id="filter-severity-label">Severity</InputLabel>
          <Select
            labelId="filter-severity-label"
            id="filter-severity"
            label="Severity"
            value={filters.severity}
            onChange={(e) =>
              onChange({
                ...filters,
                severity: e.target.value as SeverityLevel | 'all',
              })
            }
          >
            <MenuItem value="all">All Severities</MenuItem>
            {SEVERITIES.map((severity) => (
              <MenuItem key={severity.value} value={severity.value}>
                {severity.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button
          type="button"
          variant="outlined"
          color="secondary"
          startIcon={<ClearIcon aria-hidden="true" />}
          onClick={onClear}
          disabled={!hasActiveFilters}
          sx={{ whiteSpace: 'nowrap' }}
        >
          Clear
        </Button>
      </Box>

      <Typography
        variant="body2"
        color="text.secondary"
        aria-live="polite"
        sx={{ mt: 1.5 }}
      >
        Showing {visibleCount} of {totalCount} criteria
      </Typography>
    </Paper>
  );
}
