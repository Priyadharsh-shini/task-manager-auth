// components/TaskCard.jsx
// Renders a single task card with actions

const STATUS_BADGE = {
  "Pending":     "badge badge-pending",
  "In Progress": "badge badge-inprogress",
  "Completed":   "badge badge-completed",
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

const TaskCard = ({ task, onComplete, onDelete }) => {
  const isCompleted = task.status === "Completed";

  return (
    <article className="card task-card" style={isCompleted ? { opacity: 0.7 } : {}}>
      {/* Header: title + badge */}
      <div className="task-card-header">
        <h3 className="task-title" style={isCompleted ? { textDecoration: "line-through" } : {}}>
          {task.title}
        </h3>
        <span className={STATUS_BADGE[task.status] || "badge"}>{task.status}</span>
      </div>

      {/* Description */}
      <p className="task-desc">{task.description}</p>

      {/* Meta */}
      <p className="task-meta">📅 Created: {formatDate(task.created_at)}</p>

      {/* Actions */}
      <div className="task-actions">
        {!isCompleted && (
          <button
            className="btn btn-success btn-sm"
            onClick={() => onComplete(task.id)}
            title="Mark as completed"
          >
            ✓ Complete
          </button>
        )}
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(task.id)}
          title="Delete task"
        >
          🗑 Delete
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
