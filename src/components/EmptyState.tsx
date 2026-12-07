import type { ReactNode } from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';

export interface EmptyStateProps {
  title: string;
  description: string;
  actions?: ReactNode;
  icon?: ReactNode;
}

export function EmptyState({ title, description, actions, icon }: EmptyStateProps) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 3, sm: 5 },
        textAlign: 'center',
        borderStyle: 'dashed',
      }}
    >
      <Stack spacing={2} alignItems="center" maxWidth={520} mx="auto">
        {icon && (
          <Box sx={{ color: 'primary.main', display: 'flex' }} aria-hidden="true">
            {icon}
          </Box>
        )}

        <Typography variant="h2" component="h2">
          {title}
        </Typography>

        <Typography variant="body1" color="text.secondary">
          {description}
        </Typography>

        {actions && (
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{ pt: 1, width: { xs: '100%', sm: 'auto' } }}
          >
            {actions}
          </Stack>
        )}
      </Stack>
    </Paper>
  );
}
