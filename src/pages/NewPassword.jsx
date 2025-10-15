import React, { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import api from "./api";
import "bootstrap/dist/css/bootstrap.min.css";

const NewPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { token } = useParams();
  const decodedToken = decodeURIComponent(token);
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const emailFromQuery = params.get("email") || "";
  const [email, setEmail] = useState(emailFromQuery);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    try {
      await api.post("/auth/reset-password", {
        email,
        token: decodedToken,
        newPassword,
        confirmPassword,
      });
      setMessage("Password reset successfully! Redirecting to login...");
      setTimeout(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        (Array.isArray(err.response?.data) ? err.response.data[0]?.description : "") ||
        "Password reset failed. Please try again."
      );
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "400px" }}>
        <div className="text-center mb-4">
          <img
            src="/images/educore-logo.png"
            alt="Educore College Logo"
            className="mb-3"
            style={{ maxWidth: "200px", height: "auto" }}
          />
          <h3 className="text-primary">Reset Password</h3>
          <p className="text-muted">Enter your email and set a new password</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="newPassword" className="form-label">New Password</label>
            <input
              type="password"
              className="form-control"
              id="newPassword"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label">Confirm New Password</label>
            <input
              type="password"
              className="form-control"
              id="confirmPassword"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewPassword;