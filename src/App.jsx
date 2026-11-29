import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { getCurrentUser } from './utils/helpers';
import { ThemeProvider } from './contexts/ThemeContext';
import { SidebarProvider } from './contexts/SidebarContext';
import ThemeToggle from './components/common/ThemeToggle';
import ScrollToTop from './components/common/ScrollToTop';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import AdminRekap from './pages/Admin/AdminRekap';
import LaporanBulanan from './pages/Admin/LaporanBulanan';
import GuruDashboard from './pages/Guru/GuruDashboard';
import JadwalMengajar from './pages/Guru/JadwalMengajar';
import DetailSesi from './pages/Guru/DetailSesi';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRole }) => {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && currentUser.role !== allowedRole) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <Router>
          <ThemeToggle />
          <ScrollToTop />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            {/* Staf TPMPS Routes */}
            <Route
              path="/admin/rekapitulasi"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminRekap />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/laporan-bulanan"
              element={
                <ProtectedRoute allowedRole="admin">
                  <LaporanBulanan />
                </ProtectedRoute>
              }
            />

            {/* Guru Routes */}
            <Route
              path="/guru"
              element={
                <ProtectedRoute allowedRole="guru">
                  <GuruDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/guru/Jadwal-mengajar"
              element={
                <ProtectedRoute allowedRole="guru">
                  <JadwalMengajar />
                </ProtectedRoute>
              }
            />
            <Route
              path="/guru/detail-sesi"
              element={
                <ProtectedRoute allowedRole="guru">
                  <DetailSesi />
                </ProtectedRoute>
              }
            />
            {/* Fallback Route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </SidebarProvider>
    </ThemeProvider>
  );
}

export default App;
