/**
 * taskController.js
 * Handles business logic for all task-related API routes.
 */

const Task = require("../models/Task");

const VALID_STATUSES = ["Pending", "In Progress", "Completed"];

// ─── GET /tasks ────────────────────────────────────────────────────────────────
/**
 * Returns all tasks, optionally filtered by ?status= query param.
 */
const getAllTasks = (req, res) => {
  try {
    const { status } = req.query;
    const tasks = Task.getAll(status || null);
    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (err) {
    console.error("[getAllTasks]", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ─── POST /tasks ───────────────────────────────────────────────────────────────
/**
 * Creates a new task.
 * Body: { title, description, status }
 */
const createTask = (req, res) => {
  try {
    const { title, description, status } = req.body;

    // --- Validation ---
    const errors = [];
    if (!title || typeof title !== "string" || title.trim().length === 0) {
      errors.push("Title is required.");
    }
    if (!description || typeof description !== "string" || description.trim().length < 20) {
      errors.push("Description must be at least 20 characters.");
    }
    if (status && !VALID_STATUSES.includes(status)) {
      errors.push(`Status must be one of: ${VALID_STATUSES.join(", ")}.`);
    }
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const task = Task.create(title, description, status || "Pending");
    return res.status(201).json({ success: true, data: task });
  } catch (err) {
    console.error("[createTask]", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ─── PUT /tasks/:id ────────────────────────────────────────────────────────────
/**
 * Updates the status of a task.
 * Body: { status }
 */
const updateTaskStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required." });
    }
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${VALID_STATUSES.join(", ")}.`,
      });
    }

    const task = Task.updateStatus(id, status);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    return res.status(200).json({ success: true, data: task });
  } catch (err) {
    console.error("[updateTaskStatus]", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ─── DELETE /tasks/:id ─────────────────────────────────────────────────────────
/**
 * Deletes a task by id.
 */
const deleteTask = (req, res) => {
  try {
    const { id } = req.params;
    const deleted = Task.delete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }
    return res.status(200).json({ success: true, message: "Task deleted successfully." });
  } catch (err) {
    console.error("[deleteTask]", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

module.exports = { getAllTasks, createTask, updateTaskStatus, deleteTask };
