/**
 * db.js - Simple JSON file-based database
 * Can be replaced with MySQL/MongoDB adapter without changing controllers.
 *
 * For MySQL swap:
 *   npm install mysql2
 *   Use mysql2/promise createPool() here
 */

const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "../data/tasks.json");

// Ensure data directory and file exist
function ensureDb() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DB_PATH)) fs.writeFileSync(DB_PATH, JSON.stringify({ tasks: [] }));
}

function readDb() {
  ensureDb();
  return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
}

function writeDb(data) {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

module.exports = { readDb, writeDb };
