import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import MainMenu from "./components/MainMenu";
import Footer from "./components/Footer";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import VacationsPage from "./pages/VacationsPage";
import ReportsPage from "./pages/ReportsPage";
import AdminDashboard from "./pages/AdminDashboard";
import { CircularProgress, Box } from "@mui/material";
import type { ReactNode } from "react";

// Component: ProtectedRoute - supports role-based protection
function ProtectedRoute({ children, role }: { children: ReactNode; role?: string }) {
  const { token, role: userRole, loading } = useAuth();
  if (loading) return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
      <CircularProgress size={60} color="primary" />
    </Box>
  );
  if (!token) return <Navigate to="/login" replace />;
  if (role && userRole !== role) return <Navigate to="/vacations" replace />;
  return <>{children}</>;
}

export default function App({ setMode, mode }: { setMode: (mode: 'light' | 'dark') => void, mode: 'light' | 'dark' }) {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <MainMenu setMode={setMode} mode={mode} />
            <Box sx={{ flex: 1 }}>
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                {/* Vacations: لأي مستخدم مسجل */}
                <Route
                  path="/vacations"
                  element={
                    <ProtectedRoute>
                      <VacationsPage />
                    </ProtectedRoute>
                  }
                />
                {/* AdminDashboard: للإدمن فقط */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute role="admin">
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                {/* ReportsPage: للإدمن فقط */}
                <Route
                  path="/reports"
                  element={
                    <ProtectedRoute role="admin">
                      <ReportsPage />
                    </ProtectedRoute>
                  }
                />
                {/* Default redirect */}
                <Route path="/" element={<Navigate to="/vacations" />} />
                {/* 404 Not Found */}
                <Route path="*" element={<div>404 Not Found</div>} />
              </Routes>
            </Box>
            <Footer />
          </Box>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}
