/**
 * tasks.js - Task Routes
 * Mounts on /tasks
 */

const express = require("express");
const router = express.Router();
const {
  getAllTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");

// GET /tasks          – list all (optional ?status= filter)
router.get("/", getAllTasks);

// POST /tasks         – create a task
router.post("/", createTask);

// PUT /tasks/:id      – update task status
router.put("/:id", updateTaskStatus);

// DELETE /tasks/:id   – delete a task
router.delete("/:id", deleteTask);

module.exports = router;
