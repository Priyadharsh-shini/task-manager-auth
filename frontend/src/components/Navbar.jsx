// components/Navbar.jsx
// Top navigation bar with dark mode toggle and user info

const Navbar = ({ darkMode, setDarkMode, currentPage, setPage, user, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Brand */}
        <div className="navbar-brand">
          📋 TaskFlow
        </div>

        {/* Links + Toggle */}
        <div className="navbar-links">
          {user && (
            <>
              <button
                className={`nav-link ${currentPage === "dashboard" ? "active" : ""}`}
                onClick={() => setPage("dashboard")}
                style={{ background: "none", border: "none" }}
              >
                🏠 <span>Dashboard</span>
              </button>
              <button
                className={`nav-link ${currentPage === "add" ? "active" : ""}`}
                onClick={() => setPage("add")}
                style={{ background: "none", border: "none" }}
              >
                ➕ <span>Add Task</span>
              </button>
            </>
          )}

          {/* Dark Mode Toggle */}
          <button
            className="dark-toggle"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          {/* User info + Logout */}
          {user && (
            <div className="nav-user">
              <span className="nav-username">👤 {user.name}</span>
              <button className="btn btn-ghost btn-sm" onClick={onLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
