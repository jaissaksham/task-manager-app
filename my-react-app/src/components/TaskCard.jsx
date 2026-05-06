import { useState } from 'react';

export default function TaskCard({ task, onUpdate, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const priorityEmoji = { low: '🟢', medium: '🟡', high: '🔴' };
  const statusEmoji = { pending: '⏳', 'in-progress': '🔄', completed: '✅' };

  const handleStatusCycle = () => {
    const cycle = ['pending', 'in-progress', 'completed'];
    const nextIndex = (cycle.indexOf(task.status) + 1) % cycle.length;
    onUpdate(task._id, { ...task, status: cycle[nextIndex] });
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(task._id), 300);
  };

  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div
      className={`task-card priority-${task.priority} status-${task.status} ${isDeleting ? 'deleting' : ''}`}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="task-card-header">
        <button
          className={`status-toggle status-${task.status}`}
          onClick={(e) => {
            e.stopPropagation();
            handleStatusCycle();
          }}
          title="Click to change status"
          aria-label={`Status: ${task.status}. Click to change.`}
        >
          {statusEmoji[task.status]}
        </button>

        <div className="task-info">
          <h3 className={task.status === 'completed' ? 'completed-title' : ''}>
            {task.title}
          </h3>
          <div className="task-meta">
            <span className={`priority-badge priority-${task.priority}`}>
              {priorityEmoji[task.priority]} {task.priority}
            </span>
            <span className="task-time">{timeAgo(task.createdAt)}</span>
          </div>
        </div>

        <div className="task-actions">
          <button
            className="btn-icon btn-edit"
            onClick={(e) => {
              e.stopPropagation();
              onUpdate(task._id, null); // null signals "enter edit mode"
            }}
            title="Edit task"
            aria-label="Edit task"
          >
            ✏️
          </button>
          <button
            className="btn-icon btn-delete"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete();
            }}
            title="Delete task"
            aria-label="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>

      {isExpanded && task.description && (
        <div className="task-description">
          <p>{task.description}</p>
        </div>
      )}
    </div>
  );
}
