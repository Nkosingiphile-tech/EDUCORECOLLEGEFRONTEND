import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";
import "bootstrap/dist/css/bootstrap.min.css";
import { jwtDecode } from "jwt-decode";
import { motion, AnimatePresence } from "framer-motion";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");n
  const [loading, setLoading] = useState(false); // 👈 NEW: loading state
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await api.post("/auth/login", { email, password });
      const { token, refreshToken, roles, mustChangePassword } = response.data;

      if (mustChangePassword) {
        const { resetToken, email } = response.data;
        if (!resetToken || !email) {
          setError("Password reset information missing. Please contact support.");
          setLoading(false);
          return;
        }
        navigate(
          `/new-password/${encodeURIComponent(resetToken)}?email=${encodeURIComponent(email)}`
        );
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.removeItem("studentId");
      localStorage.removeItem("lecturerId");

      try {
        const decoded = jwtDecode(token);
        if (decoded.sub) {
          localStorage.setItem("studentId", decoded.sub);
          localStorage.setItem("lecturerId", decoded.sub);
        }
      } catch (err) {
        console.error("Failed to decode token:", err);
      }

      if (roles.includes("Admin")) navigate("/admin");
      else if (roles.includes("Lecturer")) navigate("/lecturer");
      else if (roles.includes("Student")) navigate("/student");
      else setError("Invalid role");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light position-relative">
      {/* ⚡ Animated Overlay Loader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            style={{
              backgroundColor: "rgba(252, 255, 255, 0.8)",
              backdropFilter: "blur(3px)",
              zIndex: 10,
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-center"
            >
              <motion.div
                className="w-12 h-12 border-4 border-primary border-top-0 rounded-circle mx-auto mb-3"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              />
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.2 }}
                className="fw-bold text-primary"
              >
                Signing you in...
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="card shadow-lg p-4" style={{ width: "400px", zIndex: 1 }}>
        <div className="text-center mb-4">
          <img
            src="/images/educore-logo.png"
            alt="Educore College Logo"
            className="mb-3"
            style={{ maxWidth: "200px", height: "auto" }}
          />
          <h3 className="text-primary">Educore College - Online</h3>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="mb-3 text-end">
            <a href="/forgot-password" className="text-decoration-none">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 d-flex align-items-center justify-content-center"
            disabled={loading}
          >
            {loading ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
