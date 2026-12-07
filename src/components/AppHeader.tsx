import {
  Add as AddIcon,
  Checklist as ChecklistIcon,
  Dashboard as DashboardIcon,
} from '@mui/icons-material';
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';

export function AppHeader() {
  const { pathname } = useLocation();

  return (
    <>
      <a href="#main-content" className="skip-link no-print">
        Skip to main content
      </a>

      <AppBar
        position="static"
        color="default"
        elevation={0}
        className="no-print"
        sx={{
          bgcolor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 1.5,
              py: 1,
            }}
          >
            <Box
              component={RouterLink}
              to="/"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                textDecoration: 'none',
                color: 'text.primary',
              }}
            >
              <ChecklistIcon color="primary" aria-hidden="true" />
              <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
                Accessibility Checklist
              </Typography>
            </Box>

            <Box
              component="nav"
              aria-label="Primary navigation"
              sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
            >
              <Button
                component={RouterLink}
                to="/"
                variant={pathname === '/' ? 'outlined' : 'text'}
                color="primary"
                startIcon={<DashboardIcon aria-hidden="true" />}
                aria-current={pathname === '/' ? 'page' : undefined}
              >
                Dashboard
              </Button>
              <Button
                component={RouterLink}
                to="/reviews/new"
                variant="contained"
                color="primary"
                startIcon={<AddIcon aria-hidden="true" />}
                aria-current={pathname === '/reviews/new' ? 'page' : undefined}
              >
                New Audit
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </>
  );
}
