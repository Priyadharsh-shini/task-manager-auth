/**
 * authController.js
 * Handles user registration and login with JWT.
 */

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const JWT_SECRET = process.env.JWT_SECRET || "taskflow_secret_key_2024";
const JWT_EXPIRES = "7d";

// ─── POST /auth/signup ────────────────────────────────────────
const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    const errors = [];
    if (!name || name.trim().length < 2)
      errors.push("Name must be at least 2 characters.");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.push("Please enter a valid email address.");
    if (!password || password.length < 6)
      errors.push("Password must be at least 6 characters.");
    if (errors.length > 0)
      return res.status(400).json({ success: false, errors });

    // Check if email already exists
    const existing = User.findByEmail(email);
    if (existing)
      return res.status(409).json({ success: false, errors: ["Email is already registered."] });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = User.create(name, email, hashedPassword);

    // Generate JWT
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES,
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully!",
      token,
      user,
    });
  } catch (err) {
    console.error("[signup]", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ─── POST /auth/login ─────────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    const errors = [];
    if (!email) errors.push("Email is required.");
    if (!password) errors.push("Password is required.");
    if (errors.length > 0)
      return res.status(400).json({ success: false, errors });

    // Find user
    const user = User.findByEmail(email);
    if (!user)
      return res.status(401).json({ success: false, errors: ["Invalid email or password."] });

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ success: false, errors: ["Invalid email or password."] });

    // Generate JWT
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES,
    });

    const { password: _, ...safeUser } = user;

    return res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
      user: safeUser,
    });
  } catch (err) {
    console.error("[login]", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// ─── GET /auth/me ─────────────────────────────────────────────
const getMe = (req, res) => {
  const user = User.findById(req.userId);
  if (!user) return res.status(404).json({ success: false, message: "User not found." });
  const { password, ...safeUser } = user;
  return res.status(200).json({ success: true, user: safeUser });
};

module.exports = { signup, login, getMe };
