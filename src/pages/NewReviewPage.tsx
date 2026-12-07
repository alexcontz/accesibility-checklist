import { ArrowBack as ArrowBackIcon, Check as CheckIcon } from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState, type FormEvent } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useReviews } from '../context/ReviewContext';
import type { CreateReviewInput } from '../types/review';
import { validateReviewForm } from '../utils/metricCalculations';

const INITIAL_VALUES: CreateReviewInput = {
  websiteName: '',
  targetUrl: '',
  auditorName: '',
  scopeNotes: '',
};

type TouchedFields = Record<keyof CreateReviewInput, boolean>;

const INITIAL_TOUCHED: TouchedFields = {
  websiteName: false,
  targetUrl: false,
  auditorName: false,
  scopeNotes: false,
};

export function NewReviewPage() {
  const navigate = useNavigate();
  const { createReview } = useReviews();
  const [values, setValues] = useState<CreateReviewInput>(INITIAL_VALUES);
  const [touched, setTouched] = useState<TouchedFields>(INITIAL_TOUCHED);

  useEffect(() => {
    document.title = 'Create New Audit — Accessibility Checklist Manager';
  }, []);

  const errors = validateReviewForm(values);
  const isFormValid = Object.keys(errors).length === 0;

  const handleChange = (field: keyof CreateReviewInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: keyof CreateReviewInput) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({
      websiteName: true,
      targetUrl: true,
      auditorName: true,
      scopeNotes: true,
    });

    if (!isFormValid) {
      return;
    }

    const reviewId = createReview(values);
    navigate(`/reviews/${reviewId}`);
  };

  return (
    <Stack spacing={3} maxWidth={680} mx="auto">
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
          Create New Audit
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Enter website details to initialize a 24-check WCAG manual evaluation.
        </Typography>
      </Box>

      <Card>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Stack spacing={2.5}>
              <TextField
                id="website-name"
                label="Website Name"
                placeholder="e.g., University Portal"
                value={values.websiteName}
                onChange={(e) => handleChange('websiteName', e.target.value)}
                onBlur={() => handleBlur('websiteName')}
                error={touched.websiteName && Boolean(errors.websiteName)}
                FormHelperTextProps={
                  touched.websiteName && errors.websiteName
                    ? { role: 'alert' }
                    : undefined
                }
                helperText={
                  touched.websiteName && errors.websiteName
                    ? errors.websiteName
                    : 'Required (2–100 characters).'
                }
                required
                fullWidth
              />

              <TextField
                id="target-url"
                label="Target URL"
                type="url"
                placeholder="https://example.com"
                value={values.targetUrl}
                onChange={(e) => handleChange('targetUrl', e.target.value)}
                onBlur={() => handleBlur('targetUrl')}
                error={touched.targetUrl && Boolean(errors.targetUrl)}
                FormHelperTextProps={
                  touched.targetUrl && errors.targetUrl
                    ? { role: 'alert' }
                    : undefined
                }
                helperText={
                  touched.targetUrl && errors.targetUrl
                    ? errors.targetUrl
                    : 'Required — include http:// or https://.'
                }
                required
                fullWidth
              />

              <TextField
                id="auditor-name"
                label="Auditor Name"
                placeholder="e.g., Alex Auditor"
                value={values.auditorName}
                onChange={(e) => handleChange('auditorName', e.target.value)}
                onBlur={() => handleBlur('auditorName')}
                error={touched.auditorName && Boolean(errors.auditorName)}
                FormHelperTextProps={
                  touched.auditorName && errors.auditorName
                    ? { role: 'alert' }
                    : undefined
                }
                helperText={
                  touched.auditorName && errors.auditorName
                    ? errors.auditorName
                    : 'Required (2–80 characters).'
                }
                required
                fullWidth
              />

              <TextField
                id="scope-notes"
                label="Scope Notes (Optional)"
                placeholder="Pages, user flows, browsers, or assistive technologies in scope..."
                value={values.scopeNotes}
                onChange={(e) => handleChange('scopeNotes', e.target.value)}
                onBlur={() => handleBlur('scopeNotes')}
                error={touched.scopeNotes && Boolean(errors.scopeNotes)}
                FormHelperTextProps={
                  touched.scopeNotes && errors.scopeNotes
                    ? { role: 'alert' }
                    : undefined
                }
                helperText={
                  touched.scopeNotes && errors.scopeNotes
                    ? errors.scopeNotes
                    : `${values.scopeNotes.length}/1000 characters`
                }
                multiline
                minRows={3}
                fullWidth
              />

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                justifyContent="flex-end"
                sx={{ pt: 1 }}
              >
                <Button component={RouterLink} to="/" variant="outlined" color="secondary">
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<CheckIcon aria-hidden="true" />}
                  disabled={!isFormValid}
                >
                  Start Audit
                </Button>
              </Stack>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  );
}
