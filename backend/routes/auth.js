/**
 * auth.js - Auth Routes
 * Mounts on /auth
 */

const express = require("express");
const router = express.Router();
const { signup, login, getMe } = require("../controllers/authController");
const protect = require("../config/authMiddleware");

// POST /auth/signup  — Register new user
router.post("/signup", signup);

// POST /auth/login   — Login
router.post("/login", login);

// GET  /auth/me      — Get current user (protected)
router.get("/me", protect, getMe);

module.exports = router;
