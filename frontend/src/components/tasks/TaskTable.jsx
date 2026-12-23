import {
  ClipboardList,
  Pencil,
  Trash2,
  Check,
  RotateCcw,
} from 'lucide-react';

const statusLabels = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Completed',
};

function formatDate(value) {
  if (!value) return 'No deadline';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Invalid deadline';
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export default function TaskTable({
  tasks,
  emptyMessage = 'No tasks found.',
  onEdit,
  onDelete,
  onToggle,
  busyId = null,
}) {
  const hasActions = Boolean(
    onEdit || onDelete || onToggle
  );

  if (!tasks.length) {
    return (
      <div className="empty-state">
        <ClipboardList size={36} />
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="task-table">

        <thead>
          <tr>
            <th>Task Name</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Deadline</th>

            {hasActions && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task._id}>

              <td>
                <div className="task-title">
                  {task.title}
                </div>

                {task.description && (
                  <div className="task-description">
                    {task.description}
                  </div>
                )}
              </td>

              <td>
                <span
                  className={`pill priority-${task.priority}`}
                >
                  {task.priority}
                </span>
              </td>

              <td>
                <span
                  className={`pill status-${task.status}`}
                >
                  {statusLabels[task.status]}
                </span>
              </td>

              <td className="deadline-cell">
                {formatDate(task.deadline)}
              </td>

              {hasActions && (
                <td>
                  <div className="task-actions">

                    {onEdit && (
                      <button
                        type="button"
                        className="action-button edit-button"
                        title="Edit task"
                        aria-label={`Edit ${task.title}`}
                        onClick={() => onEdit(task)}
                        disabled={Boolean(busyId)}
                      >
                        <Pencil size={17} />
                      </button>
                    )}

                    {onToggle && (
                      <button
                        type="button"
                        className="action-button complete-button"
                        title={
                          task.status === 'done'
                            ? 'Reopen task'
                            : 'Mark completed'
                        }
                        aria-label={
                          task.status === 'done'
                            ? `Reopen ${task.title}`
                            : `Complete ${task.title}`
                        }
                        onClick={() => onToggle(task)}
                        disabled={Boolean(busyId)}
                      >
                        {task.status === 'done'
                          ? <RotateCcw size={17} />
                          : <Check size={18} />}
                      </button>
                    )}

                    {onDelete && (
                      <button
                        type="button"
                        className="action-button delete-button"
                        title="Delete task"
                        aria-label={`Delete ${task.title}`}
                        onClick={() => onDelete(task)}
                        disabled={Boolean(busyId)}
                      >
                        <Trash2 size={17} />
                      </button>
                    )}

                  </div>
                </td>
              )}

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}