import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { ProtectedRoute } from './components/ProtectedRoute';

const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const IssueStreamPage = lazy(() => import('./pages/IssueStreamPage'));
const IssueDetailPage = lazy(() => import('./pages/IssueDetailPage'));
const ProjectSettingsPage = lazy(() => import('./pages/ProjectSettingsPage'));

export default function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <BrowserRouter>
          <Suspense
            fallback={<div className="min-h-screen bg-slate-950 text-white p-8">Loading LiveCrash...</div>}
          >
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:id/issues" element={<IssueStreamPage />} />
                <Route path="/issues/:fingerprint" element={<IssueDetailPage />} />
                <Route path="/projects/:id/settings" element={<ProjectSettingsPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/projects" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SocketProvider>
    </AuthProvider>
  );
}
