import { Add as AddIcon, ArrowBack as ArrowBackIcon, ErrorOutline as ErrorOutlineIcon } from '@mui/icons-material';
import { Button, Stack, Typography } from '@mui/material';
import { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';

export function NotFoundPage() {
  useEffect(() => {
    document.title = '404 Not Found — Accessibility Checklist Manager';
  }, []);
  return (
    <Stack spacing={3}>
      <Typography variant="h1" component="h1">
        404 — Page Not Found
      </Typography>

      <EmptyState
        icon={<ErrorOutlineIcon sx={{ fontSize: 48 }} />}
        title="That route does not exist"
        description="The page you requested could not be found. Return to the dashboard to view saved audits or start a new accessibility evaluation."
        actions={
          <>
            <Button
              component={RouterLink}
              to="/"
              variant="contained"
              startIcon={<ArrowBackIcon aria-hidden="true" />}
            >
              Back to Dashboard
            </Button>
            <Button
              component={RouterLink}
              to="/reviews/new"
              variant="outlined"
              startIcon={<AddIcon aria-hidden="true" />}
            >
              Create New Audit
            </Button>
          </>
        }
      />
    </Stack>
  );
}
