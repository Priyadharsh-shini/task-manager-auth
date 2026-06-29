/**
 * authService.js
 * Handles signup, login, logout and token storage.
 */

import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Auth API ──────────────────────────────────────────────────

export const signupUser = async (name, email, password) => {
  const res = await api.post("/auth/signup", { name, email, password });
  return res.data;
};

export const loginUser = async (email, password) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
};

export const getMe = async () => {
  const res = await api.get("/auth/me");
  return res.data;
};

// ── Token helpers ─────────────────────────────────────────────

export const saveToken = (token) => localStorage.setItem("token", token);
export const saveUser  = (user)  => localStorage.setItem("user", JSON.stringify(user));
export const getToken  = ()      => localStorage.getItem("token");
export const getUser   = ()      => JSON.parse(localStorage.getItem("user") || "null");

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const isLoggedIn = () => !!localStorage.getItem("token");
