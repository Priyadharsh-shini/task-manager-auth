// pages/Login.jsx
// Login form with validation

import { useState } from "react";
import { loginUser, saveToken, saveUser } from "../services/authService";

const Login = ({ onLogin, switchToSignup }) => {
  const [form, setForm]       = useState({ email: "", password: "" });
  const [errors, setErrors]   = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = [];
    if (!form.email)    errs.push("Email is required.");
    if (!form.password) errs.push("Password is required.");
    if (errs.length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res = await loginUser(form.email, form.password);
      saveToken(res.token);
      saveUser(res.user);
      onLogin(res.user);
    } catch (err) {
      const serverErrors = err?.response?.data?.errors;
      setErrors(serverErrors || ["Login failed. Please try again."]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">📋 TaskFlow</div>
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-subtitle">Log in to manage your tasks</p>

        {/* Errors */}
        {errors.length > 0 && (
          <div className="auth-error-box">
            {errors.map((e, i) => <p key={i}>⚠ {e}</p>)}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input
              type="email" id="email" name="email"
              className="form-control"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <input
              type="password" id="password" name="password"
              className="form-control"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
            />
          </div>

          <button type="submit" className="btn btn-primary auth-btn" disabled={loading}>
            {loading ? "Logging in..." : "Log In →"}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <button className="auth-link-btn" onClick={switchToSignup}>
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
