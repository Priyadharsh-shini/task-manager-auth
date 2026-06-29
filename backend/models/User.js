/**
 * User.js - User Model
 * Handles user storage and lookup.
 *
 * Schema:
 *   id         - Integer
 *   name       - String
 *   email      - String (unique)
 *   password   - String (bcrypt hashed)
 *   created_at - Timestamp
 */

const fs = require("fs");
const path = require("path");

const USERS_PATH = path.join(__dirname, "../data/users.json");

function ensureFile() {
  const dir = path.dirname(USERS_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(USERS_PATH)) fs.writeFileSync(USERS_PATH, JSON.stringify({ users: [] }));
}

function readUsers() {
  ensureFile();
  return JSON.parse(fs.readFileSync(USERS_PATH, "utf-8"));
}

function writeUsers(data) {
  ensureFile();
  fs.writeFileSync(USERS_PATH, JSON.stringify(data, null, 2));
}

class User {
  static getAll() {
    return readUsers().users;
  }

  static findByEmail(email) {
    const db = readUsers();
    return db.users.find((u) => u.email === email.toLowerCase()) || null;
  }

  static findById(id) {
    const db = readUsers();
    return db.users.find((u) => u.id === Number(id)) || null;
  }

  static create(name, email, hashedPassword) {
    const db = readUsers();
    const newUser = {
      id: db.users.length ? Math.max(...db.users.map((u) => u.id)) + 1 : 1,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      created_at: new Date().toISOString(),
    };
    db.users.push(newUser);
    writeUsers(db);
    // Return user without password
    const { password, ...safeUser } = newUser;
    return safeUser;
  }
}

module.exports = User;
