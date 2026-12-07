import {
  Block as BlockIcon,
  CancelOutlined as CancelOutlinedIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
  HelpOutline as HelpOutlineIcon,
} from '@mui/icons-material';
import { Box, Button } from '@mui/material';
import type { ReactElement } from 'react';
import type { FindingStatus } from '../types/review';

interface StatusOption {
  value: FindingStatus;
  label: string;
  color: 'success' | 'error' | 'secondary' | 'info';
  icon: ReactElement;
}

const STATUS_OPTIONS: StatusOption[] = [
  {
    value: 'pass',
    label: 'Pass',
    color: 'success',
    icon: <CheckCircleOutlineIcon fontSize="small" aria-hidden="true" />,
  },
  {
    value: 'fail',
    label: 'Fail',
    color: 'error',
    icon: <CancelOutlinedIcon fontSize="small" aria-hidden="true" />,
  },
  {
    value: 'not_applicable',
    label: 'Not Applicable',
    color: 'secondary',
    icon: <BlockIcon fontSize="small" aria-hidden="true" />,
  },
  {
    value: 'not_tested',
    label: 'Not Tested',
    color: 'info',
    icon: <HelpOutlineIcon fontSize="small" aria-hidden="true" />,
  },
];

export interface StatusButtonGroupProps {
  status: FindingStatus;
  criterionTitle: string;
  onChange: (status: FindingStatus) => void;
}

export function StatusButtonGroup({
  status,
  criterionTitle,
  onChange,
}: StatusButtonGroupProps) {
  return (
    <Box
      role="group"
      aria-label={`Evaluation status for ${criterionTitle}`}
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, auto)' },
        justifyContent: { sm: 'start' },
        gap: 1,
      }}
    >
      {STATUS_OPTIONS.map((option) => {
        const isSelected = status === option.value;

        return (
          <Button
            key={option.value}
            type="button"
            size="small"
            color={option.color}
            variant={isSelected ? 'contained' : 'outlined'}
            startIcon={option.icon}
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            sx={{ minHeight: 44, px: 1.5 }}
          >
            {option.label}
          </Button>
        );
      })}
    </Box>
  );
}
