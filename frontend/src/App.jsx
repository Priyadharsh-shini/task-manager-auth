// App.jsx — Root component
// Handles auth state, routing, dark mode, and toast system

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddTask from "./pages/AddTask";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { useToast } from "./components/Toast";
import { getUser, logout, isLoggedIn } from "./services/authService";

function App() {
  const [page, setPage]         = useState("dashboard");
  const [authPage, setAuthPage] = useState("login");   // "login" | "signup"
  const [user, setUser]         = useState(() => isLoggedIn() ? getUser() : null);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");

  const { addToast, ToastContainer } = useToast();

  // Apply dark class to body
  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Called after successful login/signup
  const handleLogin = (userData) => {
    setUser(userData);
    setPage("dashboard");
    addToast(`Welcome, ${userData.name}! 👋`);
  };

  // Logout
  const handleLogout = () => {
    logout();
    setUser(null);
    setAuthPage("login");
    addToast("Logged out successfully.");
  };

  return (
    <div className="app-wrapper">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        currentPage={page}
        setPage={setPage}
        user={user}
        onLogout={handleLogout}
      />

      <main className="page-content">
        {/* Show auth pages if not logged in */}
        {!user ? (
          authPage === "login" ? (
            <Login
              onLogin={handleLogin}
              switchToSignup={() => setAuthPage("signup")}
            />
          ) : (
            <Signup
              onLogin={handleLogin}
              switchToLogin={() => setAuthPage("login")}
            />
          )
        ) : (
          /* Show app pages if logged in */
          page === "dashboard" ? (
            <Dashboard addToast={addToast} setPage={setPage} />
          ) : (
            <AddTask addToast={addToast} setPage={setPage} />
          )
        )}
      </main>

      <ToastContainer />
    </div>
  );
}

export default App;
