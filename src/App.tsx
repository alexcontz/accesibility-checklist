import { Alert, Box, Container, Typography } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';
import { AppHeader } from './components/AppHeader';
import { useReviews } from './context/ReviewContext';

function AppShell() {
  const { storageError, clearStorageError } = useReviews();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppHeader />

      <Container
        component="main"
        id="main-content"
        maxWidth="lg"
        sx={{ py: 4, flex: 1 }}
      >
        {storageError && (
          <Alert
            severity="warning"
            onClose={clearStorageError}
            sx={{ mb: 3 }}
            className="no-print"
          >
            {storageError}
          </Alert>
        )}

        <Typography variant="h1" component="h1" gutterBottom>
          Accessibility Checklist Manager
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manual web accessibility audit workspace.
        </Typography>
      </Container>
    </Box>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
