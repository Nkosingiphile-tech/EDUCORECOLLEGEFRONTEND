import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// 1. MANITNE CSS ONLY (Bootstrap CSS removed to fix overlapping)
import '@mantine/core/styles.css';
import { MantineProvider } from '@mantine/core';

// Pages
import LoginPage from "./pages/LoginPage.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import LecturerDashboard from "./pages/LecturerDashboard.jsx";
import StudentDashboard from "./pages/StudentDashboard.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import NewPassword from "./pages/NewPassword.jsx";

// Helper to decode JWT
const parseJwt = (token) => {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch (e) {
    return null;
  }
};

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/" replace />;

  const decoded = parseJwt(token);
  if (!decoded) return <Navigate to="/" replace />;

  const userRoles = decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] 
    ? [decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]] 
    : [];

  const isAllowed = allowedRoles.some((role) => userRoles.includes(role));

  return isAllowed ? children : <Navigate to="/" replace />;
};

function App() {
  return (
    <MantineProvider defaultColorScheme="light">
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/new-password/:token" element={<NewPassword />} />

          {/* Protected routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/lecturer"
            element={
              <ProtectedRoute allowedRoles={["Lecturer"]}>
                <LecturerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRoles={["Student"]}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MantineProvider>
  );
}

export default App;