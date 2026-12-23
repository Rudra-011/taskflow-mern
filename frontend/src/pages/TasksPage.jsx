import { useCallback, useState } from 'react';
import { RefreshCw, Plus } from 'lucide-react';

import {
  getTasks,
  getOverdueTasks,
  createTask,
  updateTask,
  deleteTask,
  getApiError,
} from '../api/taskApi';

import useApiData from '../hooks/useApiData';

import TaskTable from '../components/tasks/TaskTable';
import TaskForm from '../components/tasks/TaskForm';
import TaskFilters from '../components/tasks/TaskFilters';

import '../styles/tasks.css';

const defaultFilters = {
  search: '',
  priority: '',
  status: '',
  sort: 'newest',
};

const views = {
  all: {
    title: 'All Tasks',
    description: 'Manage and monitor all your tasks.',
    empty: 'No tasks have been created yet.',
  },

  today: {
    title: "Today's Tasks",
    description: 'Tasks scheduled for today.',
    empty: 'No tasks are due today.',

    load: async (signal) => {
      const tasks = await getTasks({}, signal);
      const today = new Date().toDateString();

      return tasks.filter(
        (task) =>
          task.deadline &&
          new Date(task.deadline).toDateString() === today
      );
    },
  },

  overdue: {
    title: 'Overdue Tasks',
    description: 'Incomplete tasks past their deadlines.',
    empty: 'No overdue tasks.',

    load: (signal) => getOverdueTasks(signal),
  },

  completed: {
    title: 'Completed Tasks',
    description: 'Review your completed work.',
    empty: 'No completed tasks yet.',

    load: (signal) =>
      getTasks(
        {
          status: 'done',
          sort: 'newest',
        },
        signal
      ),
  },
};

export default function TasksPage({ view = 'all' }) {
  const config = views[view];

  const [draftFilters, setDraftFilters] =
    useState(defaultFilters);

  const [appliedFilters, setAppliedFilters] =
    useState(defaultFilters);

  const [form, setForm] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState('');

  // Load tasks according to the selected page and filters.
  const loadTasks = useCallback(
    async (signal) => {
      if (view !== 'all') {
        return config.load(signal);
      }

      const params = {
        sort: appliedFilters.sort,
      };

      if (appliedFilters.search) {
        params.search = appliedFilters.search;
      }

      if (appliedFilters.priority) {
        params.priority = appliedFilters.priority;
      }

      if (appliedFilters.status) {
        params.status = appliedFilters.status;
      }

      return getTasks(params, signal);
    },
    [view, config, appliedFilters]
  );

  const {
    data,
    loading,
    error,
    reload,
  } = useApiData(loadTasks);

  const filtersActive = Boolean(
    appliedFilters.search ||
    appliedFilters.priority ||
    appliedFilters.status
  );

  function handleApplyFilters(values) {
    setActionError('');

    setAppliedFilters({
      ...values,
      search: values.search.trim(),
    });

    reload();
  }

  function handleResetFilters() {
    setActionError('');
    setDraftFilters(defaultFilters);
    setAppliedFilters(defaultFilters);

    reload();
  }

  function openCreateForm() {
    setActionError('');
    setForm({ task: null });
  }

  function openEditForm(task) {
    setActionError('');
    setForm({ task });
  }

  async function handleSave(values) {
    if (form.task) {
      await updateTask(form.task._id, values);
    } else {
      await createTask(values);

      // Reset filters so the newly created task is visible.
      setDraftFilters(defaultFilters);
      setAppliedFilters(defaultFilters);
    }

    setForm(null);
    reload();
  }

  async function handleDelete(task) {
    if (busyId) return;

    const confirmed = window.confirm(
      `Delete "${task.title}"? This cannot be undone.`
    );

    if (!confirmed) return;

    setBusyId(task._id);
    setActionError('');

    try {
      await deleteTask(task._id);
      reload();
    } catch (error) {
      setActionError(getApiError(error));
    } finally {
      setBusyId(null);
    }
  }

  async function handleToggle(task) {
    if (busyId) return;

    setBusyId(task._id);
    setActionError('');

    try {
      await updateTask(task._id, {
        status:
          task.status === 'done'
            ? 'todo'
            : 'done',
      });

      reload();
    } catch (error) {
      setActionError(getApiError(error));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="page">

      <header className="page-header">

        <div>
          <h1>{config.title}</h1>

          <p className="page-description">
            {config.description}
          </p>
        </div>

        <div className="page-actions">

          <button
            className="secondary-button"
            onClick={() => {
              setActionError('');
              reload();
            }}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          {view === 'all' && (
            <button
              className="primary-button"
              onClick={openCreateForm}
            >
              <Plus size={19} />
              New Task
            </button>
          )}

        </div>

      </header>

      {view === 'all' && (
        <TaskFilters
          values={draftFilters}
          onChange={setDraftFilters}
          onApply={handleApplyFilters}
          onReset={handleResetFilters}
          loading={loading}
        />
      )}

      {loading && (
        <div className="message-panel">
          Loading tasks...
        </div>
      )}

      {error && (
        <div className="error-panel" role="alert">
          {error}
        </div>
      )}

      {actionError && (
        <div className="error-panel" role="alert">
          {actionError}
        </div>
      )}

      {data && (
        <section className="panel">

          <div className="panel-header">
            <h2>
              {data.length}
              {' '}
              {data.length === 1 ? 'task' : 'tasks'}
            </h2>
          </div>

          <TaskTable
            tasks={data}
            emptyMessage={
              view === 'all' && filtersActive
                ? 'No tasks match your search or filters.'
                : config.empty
            }
            onEdit={openEditForm}
            onDelete={handleDelete}
            onToggle={handleToggle}
            busyId={busyId}
          />

        </section>
      )}

      {form && (
        <TaskForm
          key={form.task?._id || 'new-task'}
          task={form.task}
          onSave={handleSave}
          onClose={() => setForm(null)}
        />
      )}

    </div>
  );
}