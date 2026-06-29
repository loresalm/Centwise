import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import AuthGuard from './components/auth/AuthGuard';
import LoginPage from './components/auth/LoginPage';
import LandingPage from './components/landing/LandingPage';
import AddExpensePage from './components/expenses/AddExpensePage';
import EditExpensePage from './components/expenses/EditExpensePage';
import HistoryPage from './components/history/HistoryPage';
import ReportPage from './components/reports/ReportPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<AuthGuard><LandingPage /></AuthGuard>} />
          <Route path="/add" element={<AuthGuard><AddExpensePage /></AuthGuard>} />
          <Route path="/edit" element={<AuthGuard><EditExpensePage /></AuthGuard>} />
          <Route path="/history" element={<AuthGuard><HistoryPage /></AuthGuard>} />
          <Route path="/report" element={<AuthGuard><ReportPage /></AuthGuard>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
