// pages/Signup.jsx
// Registration form with validation

import { useState } from "react";
import { signupUser, saveToken, saveUser } from "../services/authService";

const Signup = ({ onLogin, switchToLogin }) => {
  const [form, setForm]       = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors]   = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors([]);
  };

  const validate = () => {
    const errs = [];
    if (!form.name || form.name.trim().length < 2)
      errs.push("Name must be at least 2 characters.");
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.push("Please enter a valid email address.");
    if (!form.password || form.password.length < 6)
      errs.push("Password must be at least 6 characters.");
    if (form.password !== form.confirm)
      errs.push("Passwords do not match.");
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (errs.length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res = await signupUser(form.name, form.email, form.password);
      saveToken(res.token);
      saveUser(res.user);
      onLogin(res.user);
    } catch (err) {
      const serverErrors = err?.response?.data?.errors;
      setErrors(serverErrors || ["Signup failed. Please try again."]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">📋 TaskFlow</div>
        <h2 className="auth-title">Create an account</h2>
        <p className="auth-subtitle">Start managing your tasks today</p>

        {/* Errors */}
        {errors.length > 0 && (
          <div className="auth-error-box">
            {errors.map((e, i) => <p key={i}>⚠ {e}</p>)}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Full Name</label>
            <input
              type="text" id="name" name="name"
              className="form-control"
              placeholder="Priya Sharma"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
            />
          </div>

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
              placeholder="Minimum 6 characters"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="confirm">Confirm Password</label>
            <input
              type="password" id="confirm" name="confirm"
              className="form-control"
              placeholder="Re-enter your password"
              value={form.confirm}
              onChange={handleChange}
              autoComplete="new-password"
            />
          </div>

          <button type="submit" className="btn btn-primary auth-btn" disabled={loading}>
            {loading ? "Creating account..." : "Create Account →"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <button className="auth-link-btn" onClick={switchToLogin}>
            Log In
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;
