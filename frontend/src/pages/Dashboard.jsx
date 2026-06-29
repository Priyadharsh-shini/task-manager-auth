// pages/Dashboard.jsx
// Main dashboard: stats, filter bar, task grid

import { useState, useEffect, useCallback } from "react";
import TaskCard from "../components/TaskCard";
import Spinner from "../components/Spinner";
import { fetchTasks, updateTaskStatus, deleteTask } from "../services/taskService";

const FILTERS = ["All", "Pending", "In Progress", "Completed"];

const Dashboard = ({ addToast, setPage }) => {
  const [tasks, setTasks]       = useState([]);
  const [filter, setFilter]     = useState("All");
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  // ── Load tasks ──────────────────────────────────────────────
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchTasks(filter);
      setTasks(res.data || []);
    } catch (err) {
      setError("Failed to load tasks. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  // ── Stats ───────────────────────────────────────────────────
  const totalTasks     = tasks.length;
  const pendingCount   = tasks.filter((t) => t.status === "Pending").length;
  const inProgressCount= tasks.filter((t) => t.status === "In Progress").length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;

  // ── Actions ─────────────────────────────────────────────────
  const handleComplete = async (id) => {
    try {
      await updateTaskStatus(id, "Completed");
      addToast("Task marked as completed! ✓");
      loadTasks();
    } catch {
      addToast("Failed to update task.", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      addToast("Task deleted.");
      loadTasks();
    } catch {
      addToast("Failed to delete task.", "error");
    }
  };

  // ── Render ──────────────────────────────────────────────────
  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Manage and track all your tasks in one place.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setPage("add")}>
          ➕ New Task
        </button>
      </div>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-card stat-primary">
          <div className="stat-num">{totalTasks}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card stat-warning">
          <div className="stat-num">{pendingCount}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card stat-info">
          <div className="stat-num">{inProgressCount}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card stat-success">
          <div className="stat-num">{completedCount}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <Spinner />
      ) : error ? (
        <div className="card" style={{ color: "var(--danger)", textAlign: "center" }}>
          ⚠️ {error}
        </div>
      ) : tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <h3>No tasks found</h3>
          <p>{filter !== "All" ? `No tasks with status "${filter}".` : "Create your first task to get started!"}</p>
          {filter === "All" && (
            <button className="btn btn-primary" style={{ marginTop: "1rem" }} onClick={() => setPage("add")}>
              ➕ Add Task
            </button>
          )}
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={handleComplete}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
