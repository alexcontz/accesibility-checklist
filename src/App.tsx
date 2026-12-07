import { Alert, Box, Container } from '@mui/material';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppHeader } from './components/AppHeader';
import { useReviews } from './context/ReviewContext';
import { DashboardPage } from './pages/DashboardPage';
import { NewReviewPage } from './pages/NewReviewPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ReportPage } from './pages/ReportPage';
import { ReviewWorkspacePage } from './pages/ReviewWorkspacePage';

function AppShell() {
  const { storageError, clearStorageError } = useReviews();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppHeader />

      <Container
        component="main"
        id="main-content"
        tabIndex={-1}
        maxWidth="lg"
        sx={{
          py: 4,
          flex: 1,
          '&:focus': { outline: 'none' },
        }}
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

        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/reviews/new" element={<NewReviewPage />} />
          <Route path="/reviews/:id" element={<ReviewWorkspacePage />} />
          <Route path="/reviews/:id/report" element={<ReportPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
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
