import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { getApiError } from '../../api/taskApi';

function toLocalDateTime(value) {
  if (!value) return '';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '';

  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset)
    .toISOString()
    .slice(0, 16);
}

function valuesFromTask(task) {
  return {
    title: task?.title || '',
    description: task?.description || '',
    priority: task?.priority || 'medium',
    status: task?.status || 'todo',
    deadline: toLocalDateTime(task?.deadline),
  };
}

export default function TaskForm({
  task,
  onSave,
  onClose,
}) {
  const dialogRef = useRef(null);

  const [values, setValues] = useState(
    () => valuesFromTask(task)
  );

  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  function updateField(event) {
    const { name, value } = event.target;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: '',
    }));

    setSaveError('');
  }

  function validate() {
    const nextErrors = {};
    const title = values.title.trim();

    if (!title) {
      nextErrors.title = 'Title is required.';
    } else if (title.length > 120) {
      nextErrors.title =
        'Title must not exceed 120 characters.';
    }

    if (values.description.length > 1000) {
      nextErrors.description =
        'Description must not exceed 1000 characters.';
    }

    if (
      values.deadline &&
      Number.isNaN(new Date(values.deadline).getTime())
    ) {
      nextErrors.deadline = 'Enter a valid deadline.';
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving || !validate()) return;

    setSaving(true);
    setSaveError('');

    try {
      await onSave({
        title: values.title.trim(),
        description: values.description.trim(),
        priority: values.priority,
        status: values.status,
        deadline: values.deadline
          ? new Date(values.deadline).toISOString()
          : null,
      });
    } catch (error) {
      const details = error.response?.data?.errors;

      setSaveError(
        Array.isArray(details) && details.length
          ? details.join(' ')
          : getApiError(error)
      );
    } finally {
      setSaving(false);
    }
  }

  function handleCancel(event) {
    event.preventDefault();

    if (!saving) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="task-modal"
      aria-labelledby="task-form-title"
      onCancel={handleCancel}
    >
      <form
        className="task-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="task-form-header">
          <h2 id="task-form-title">
            {task ? 'Edit Task' : 'Create New Task'}
          </h2>

          <button
            type="button"
            className="task-form-close"
            onClick={onClose}
            disabled={saving}
            aria-label="Close dialog"
          >
            <X size={21} />
          </button>
        </div>

        <div className="form-field">
          <label htmlFor="task-title">
            Task title *
          </label>

          <input
            id="task-title"
            name="title"
            value={values.title}
            onChange={updateField}
            placeholder="Enter task name"
            maxLength={120}
            required
            autoFocus
            disabled={saving}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={
              errors.title ? 'title-error' : undefined
            }
          />

          {errors.title && (
            <p
              id="title-error"
              className="task-form-error"
              role="alert"
            >
              {errors.title}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="task-description">
            Description
          </label>

          <textarea
            id="task-description"
            name="description"
            value={values.description}
            onChange={updateField}
            placeholder="Add task details..."
            rows={4}
            maxLength={1000}
            disabled={saving}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description
                ? 'description-error'
                : undefined
            }
          />

          {errors.description && (
            <p
              id="description-error"
              className="task-form-error"
              role="alert"
            >
              {errors.description}
            </p>
          )}
        </div>

        <div className="form-grid">

          <div className="form-field">
            <label htmlFor="task-priority">
              Priority
            </label>

            <select
              id="task-priority"
              name="priority"
              value={values.priority}
              onChange={updateField}
              disabled={saving}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="task-status">Status</label>

            <select
              id="task-status"
              name="status"
              value={values.status}
              onChange={updateField}
              disabled={saving}
            >
              <option value="todo">To Do</option>

              <option value="in-progress">
                In Progress
              </option>

              <option value="done">
                Completed
              </option>
            </select>
          </div>

        </div>

        <div className="form-field">
          <label htmlFor="task-deadline">
            Deadline
          </label>

          <input
            id="task-deadline"
            type="datetime-local"
            name="deadline"
            value={values.deadline}
            onChange={updateField}
            disabled={saving}
            aria-invalid={Boolean(errors.deadline)}
            aria-describedby={
              errors.deadline ? 'deadline-error' : undefined
            }
          />

          {errors.deadline && (
            <p
              id="deadline-error"
              className="task-form-error"
              role="alert"
            >
              {errors.deadline}
            </p>
          )}
        </div>

        {saveError && (
          <div className="error-panel" role="alert">
            {saveError}
          </div>
        )}

        <div className="task-form-actions">

          <button
            type="button"
            className="secondary-button"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="primary-button"
            disabled={saving}
          >
            {saving
              ? 'Saving...'
              : task
                ? 'Save Changes'
                : 'Create Task'}
          </button>

        </div>
      </form>
    </dialog>
  );
}