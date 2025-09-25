import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import LoginPage from "./pages/LoginPage.js";
import AdminDashboard from "./pages/AdminDashboard.js";
import LecturerDashboard from "./pages/LecturerDashboard.js";
import StudentDashboard from "./pages/StudentDashboard.js";
import ForgotPassword from "./pages/ForgotPassword.js";
import NewPassword from "./pages/NewPassword.js";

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
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<NewPassword />} />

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
  );
}

export default App;
