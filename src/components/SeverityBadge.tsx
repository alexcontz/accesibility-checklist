import {
  ErrorOutline as ErrorOutlineIcon,
  InfoOutlined as InfoOutlinedIcon,
  ReportProblemOutlined as ReportProblemOutlinedIcon,
  WarningAmber as WarningAmberIcon,
} from '@mui/icons-material';
import { Chip } from '@mui/material';
import type { ReactElement } from 'react';
import type { SeverityLevel } from '../types/review';

interface SeverityStyle {
  label: string;
  color: string;
  bgcolor: string;
  borderColor: string;
  icon: ReactElement;
}

const SEVERITY_STYLES: Record<SeverityLevel, SeverityStyle> = {
  critical: {
    label: 'Critical',
    color: '#991b1b',
    bgcolor: '#fee2e2',
    borderColor: '#fca5a5',
    icon: <ErrorOutlineIcon fontSize="small" aria-hidden="true" />,
  },
  high: {
    label: 'High',
    color: '#9a3412',
    bgcolor: '#ffedd5',
    borderColor: '#fdba74',
    icon: <WarningAmberIcon fontSize="small" aria-hidden="true" />,
  },
  medium: {
    label: 'Medium',
    color: '#854d0e',
    bgcolor: '#fef9c3',
    borderColor: '#facc15',
    icon: <ReportProblemOutlinedIcon fontSize="small" aria-hidden="true" />,
  },
  low: {
    label: 'Low',
    color: '#1e40af',
    bgcolor: '#dbeafe',
    borderColor: '#93c5fd',
    icon: <InfoOutlinedIcon fontSize="small" aria-hidden="true" />,
  },
};

export interface SeverityBadgeProps {
  severity: SeverityLevel;
  count?: number;
}

export function SeverityBadge({ severity, count }: SeverityBadgeProps) {
  const style = SEVERITY_STYLES[severity];
  const label = count !== undefined ? `${style.label}: ${count}` : style.label;

  return (
    <Chip
      size="small"
      variant="outlined"
      icon={style.icon}
      label={label}
      sx={{
        color: style.color,
        bgcolor: style.bgcolor,
        borderColor: style.borderColor,
        '& .MuiChip-icon': {
          color: style.color,
        },
      }}
    />
  );
}
