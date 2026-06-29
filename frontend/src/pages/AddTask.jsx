// pages/AddTask.jsx
// Form to create a new task with validation

import { useState } from "react";
import { createTask } from "../services/taskService";

const INITIAL_FORM = { title: "", description: "", status: "Pending" };

const AddTask = ({ addToast, setPage }) => {
  const [form, setForm]       = useState(INITIAL_FORM);
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  // ── Validate ────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!form.title.trim())                           e.title       = "Title is required.";
    if (form.title.trim().length > 100)               e.title       = "Title must be under 100 characters.";
    if (!form.description.trim())                     e.description = "Description is required.";
    if (form.description.trim().length < 20)          e.description = "Description must be at least 20 characters.";
    return e;
  };

  // ── Handlers ────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await createTask(form);
      addToast("Task created successfully! 🎉");
      setForm(INITIAL_FORM);
      setErrors({});
      setPage("dashboard");
    } catch (err) {
      const serverErrors = err?.response?.data?.errors;
      if (serverErrors?.length) {
        addToast(serverErrors.join(" "), "error");
      } else {
        addToast("Failed to create task. Try again.", "error");
      }
    } finally {
      setLoading(false);
    }
  };

  const charCount = form.description.length;

  // ── Render ──────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: 580 }}>
      <div className="page-header">
        <div>
          <h1>Add New Task</h1>
          <p>Fill in the details below to create a task.</p>
        </div>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} noValidate>

          {/* Title */}
          <div className="form-group">
            <label className="form-label" htmlFor="title">
              Task Title <span style={{ color: "var(--danger)" }}>*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              className="form-control"
              placeholder="e.g. Build Login Page"
              value={form.title}
              onChange={handleChange}
              maxLength={100}
              aria-describedby="title-error"
            />
            {errors.title && <p id="title-error" className="form-error">{errors.title}</p>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label" htmlFor="description">
              Description <span style={{ color: "var(--danger)" }}>*</span>
            </label>
            <textarea
              id="description"
              name="description"
              className="form-control"
              placeholder="Describe the task in detail (minimum 20 characters)..."
              rows={4}
              value={form.description}
              onChange={handleChange}
              aria-describedby="desc-error desc-hint"
            />
            <p id="desc-hint" className="form-hint">
              {charCount}/500 characters
              {charCount < 20 && charCount > 0 && ` — need ${20 - charCount} more`}
            </p>
            {errors.description && <p id="desc-error" className="form-error">{errors.description}</p>}
          </div>

          {/* Status */}
          <div className="form-group">
            <label className="form-label" htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              className="form-control"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
            </select>
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", gap: ".75rem", marginTop: "1.5rem" }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Creating..." : "✓ Create Task"}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setPage("dashboard")}
              disabled={loading}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddTask;
