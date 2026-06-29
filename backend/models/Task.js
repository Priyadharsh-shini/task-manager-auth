/**
 * Task Model
 * Represents the schema for a Task.
 *
 * Schema mirrors the required DB design:
 *   id          - Integer (auto-incremented via JSON index; UUID in real DB)
 *   title       - String
 *   description - Text
 *   status      - String  ("Pending" | "In Progress" | "Completed")
 *   created_at  - Timestamp (ISO string)
 */

const { readDb, writeDb } = require("../config/db");

class Task {
  /**
   * Return all tasks, optionally filtered by status.
   * @param {string|null} status
   * @returns {Array}
   */
  static getAll(status = null) {
    const db = readDb();
    if (status && status !== "All") {
      return db.tasks.filter((t) => t.status === status);
    }
    return db.tasks;
  }

  /**
   * Find a single task by id.
   * @param {number} id
   * @returns {Object|null}
   */
  static findById(id) {
    const db = readDb();
    return db.tasks.find((t) => t.id === Number(id)) || null;
  }

  /**
   * Create and persist a new task.
   * @param {string} title
   * @param {string} description
   * @param {string} status
   * @returns {Object} created task
   */
  static create(title, description, status = "Pending") {
    const db = readDb();
    const newTask = {
      id: db.tasks.length ? Math.max(...db.tasks.map((t) => t.id)) + 1 : 1,
      title: title.trim(),
      description: description.trim(),
      status,
      created_at: new Date().toISOString(),
    };
    db.tasks.push(newTask);
    writeDb(db);
    return newTask;
  }

  /**
   * Update the status of a task.
   * @param {number} id
   * @param {string} status
   * @returns {Object|null}
   */
  static updateStatus(id, status) {
    const db = readDb();
    const idx = db.tasks.findIndex((t) => t.id === Number(id));
    if (idx === -1) return null;
    db.tasks[idx].status = status;
    writeDb(db);
    return db.tasks[idx];
  }

  /**
   * Delete a task by id.
   * @param {number} id
   * @returns {boolean}
   */
  static delete(id) {
    const db = readDb();
    const idx = db.tasks.findIndex((t) => t.id === Number(id));
    if (idx === -1) return false;
    db.tasks.splice(idx, 1);
    writeDb(db);
    return true;
  }
}

module.exports = Task;
