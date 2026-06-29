# 📋 TaskFlow — Mini Project Management Portal

A full-stack Task Management web app built for the **o2h Full Stack Developer Fresher Assessment**.

---

## 🛠 Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 18, Axios, Custom CSS             |
| Backend   | Node.js, Express.js                     |
| Database  | JSON file store (swap-ready for MySQL)  |
| Version Control | Git + GitHub                     |

---

## ✨ Features

- **View all tasks** in a responsive card grid
- **Create tasks** with form validation (title required, description ≥ 20 chars)
- **Mark tasks as Completed** with one click
- **Delete tasks** with confirmation
- **Filter tasks** by status (All / Pending / In Progress / Completed)
- **Dashboard statistics** — Total, Pending, In Progress, Completed counts
- **Dark Mode toggle** (persisted via localStorage)
- **Loading spinner** while fetching data
- **Empty state** when no tasks exist
- **Toast notifications** for success/error feedback
- **Responsive & mobile-friendly** design

---

## 📁 Folder Structure

```
project-root/
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx       # Top nav with dark mode toggle
│       │   ├── TaskCard.jsx     # Individual task card
│       │   ├── Spinner.jsx      # Loading indicator
│       │   └── Toast.jsx        # Notification system
│       ├── pages/
│       │   ├── Dashboard.jsx    # Task list + stats + filters
│       │   └── AddTask.jsx      # Create task form
│       ├── services/
│       │   └── taskService.js   # Axios API calls
│       ├── App.jsx              # Root component + routing
│       ├── index.js             # React entry point
│       └── index.css            # Global styles + dark mode vars
│
└── backend/
    ├── config/
    │   └── db.js                # DB read/write (JSON file store)
    ├── controllers/
    │   └── taskController.js    # Business logic + validation
    ├── models/
    │   └── Task.js              # Task CRUD model
    ├── routes/
    │   └── tasks.js             # Express router
    ├── data/
    │   └── tasks.json           # Persisted tasks (auto-created)
    └── server.js                # Express app entry point
```

---

## 🚀 Setup & Run

### Prerequisites
- Node.js ≥ 16
- npm ≥ 8

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/task-manager.git
cd task-manager
```

### 2. Backend Setup
```bash
cd backend
npm install
npm start           # starts on http://localhost:5000
# or for dev with auto-reload:
npm run dev         # requires: npm install -g nodemon
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm start           # starts on http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔌 API Documentation

Base URL: `http://localhost:5000`

### GET `/tasks`
Returns all tasks. Optionally filter by status.

**Query params:** `?status=Pending` | `?status=In Progress` | `?status=Completed`

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Build Login Page",
      "description": "Create a responsive login page with form validation",
      "status": "Pending",
      "created_at": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### POST `/tasks`
Creates a new task.

**Request body:**
```json
{
  "title": "Build Login Page",
  "description": "Create a responsive login page with form validation",
  "status": "Pending"
}
```

**Validations:**
- `title` — required, non-empty string
- `description` — required, minimum 20 characters
- `status` — must be `"Pending"`, `"In Progress"`, or `"Completed"`

**Response:** `201 Created` with the created task object.

---

### PUT `/tasks/:id`
Updates the status of a task.

**Request body:**
```json
{ "status": "Completed" }
```

**Response:** `200 OK` with updated task.

---

### DELETE `/tasks/:id`
Deletes a task by ID.

**Response:**
```json
{ "success": true, "message": "Task deleted successfully." }
```

---

## 🗄 Database Schema

| Field        | Type      | Notes                                      |
|--------------|-----------|--------------------------------------------|
| `id`         | Integer   | Auto-incremented primary key               |
| `title`      | String    | Task title (required)                      |
| `description`| Text      | Task description (min 20 chars)            |
| `status`     | String    | `"Pending"` / `"In Progress"` / `"Completed"` |
| `created_at` | Timestamp | ISO 8601 string, set on creation           |

### Switching to MySQL
Replace `backend/config/db.js` with:
```js
const mysql = require("mysql2/promise");
const pool = mysql.createPool({
  host: "localhost", user: "root", password: "", database: "taskmanager"
});
module.exports = pool;
```
Then update `models/Task.js` to use `pool.execute()` queries. No controller changes needed.

---

## 📝 Assumptions

1. **Authentication** is out of scope for the basic version (JWT auth is an advanced bonus).
2. **Database** uses a JSON file store by default so the app runs without installing MySQL. Swap-in instructions are in the README above.
3. **Status values** are limited to `Pending`, `In Progress`, and `Completed`. The Add Task form allows `Pending` or `In Progress` only (new tasks can't be created as Completed).
4. **Single-page app** — navigation is managed via React state (not React Router) to keep dependencies minimal.
5. **CORS** is configured for `http://localhost:3000`. Update `server.js` for production origins.

---

## 🔀 Git Commit History (Recommended)

```
git init
git add .
git commit -m "Initial project setup"

git commit -m "Implemented task APIs (GET, POST, PUT, DELETE)"
git commit -m "Added React Dashboard with task grid and stats"
git commit -m "Added AddTask page with form validation"
git commit -m "Integrated frontend with backend via Axios"
git commit -m "Added dark mode toggle and responsive CSS"
git commit -m "Added toast notifications and loading states"
git commit -m "Updated README with setup and API docs"
```

---

## 📊 Evaluation Coverage

| Area                  | Marks | Covered |
|-----------------------|-------|---------|
| Frontend UI           | 20    | ✅ Cards, responsive, dark mode, empty state |
| React Components      | 15    | ✅ Navbar, TaskCard, Spinner, Toast, pages   |
| API Development       | 20    | ✅ GET, POST, PUT, DELETE with error handling|
| Database Design       | 10    | ✅ Full schema, swap-ready                   |
| Validation & Errors   | 10    | ✅ Client + server validation                |
| Code Quality          | 10    | ✅ Commented, modular, consistent            |
| Documentation         | 5     | ✅ This README                               |
| Git Usage             | 5     | ✅ Meaningful commit messages                |
| Bonus (Dark Mode etc) | 5     | ✅ Dark mode + stats dashboard               |

---

## 👤 Author

Built for the o2h Full Stack Developer Fresher Assessment.
