import { Link } from 'react-router-dom';

import {
  ListTodo,
  Circle,
  Timer,
  CircleCheck,
  CircleAlert,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';

import {
  getStats,
  getTasks,
  getOverdueTasks,
} from '../api/taskApi';

import useApiData from '../hooks/useApiData';
import TaskTable from '../components/tasks/TaskTable';

async function loadDashboard(signal) {
  const stats = await getStats(signal);

  const tasks = await getTasks(
    { sort: 'newest' },
    signal
  );

  const overdue = await getOverdueTasks(signal);

  return {
    stats,
    tasks,
    overdue,
  };
}

export default function Dashboard() {
  const {
    data,
    loading,
    error,
    reload,
  } = useApiData(loadDashboard);

  const stats = data?.stats;

  const cards = [
    {
      label: 'Total Tasks',
      value: stats?.total,
      icon: ListTodo,
      color: 'purple',
    },
    {
      label: 'To Do',
      value: stats?.todo,
      icon: Circle,
      color: 'blue',
    },
    {
      label: 'In Progress',
      value: stats?.inProgress,
      icon: Timer,
      color: 'amber',
    },
    {
      label: 'Completed',
      value: stats?.done,
      icon: CircleCheck,
      color: 'green',
    },
    {
      label: 'Overdue',
      value: stats?.overdue,
      icon: CircleAlert,
      color: 'red',
    },
  ];

  return (
    <div className="page">

      <header className="page-header">
        <div>
          <h1>Dashboard</h1>

          <p className="page-description">
            Overview of your tasks and progress.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={reload}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </header>

      {loading && (
        <div className="message-panel">
          Loading dashboard...
        </div>
      )}

      {error && (
        <div className="error-panel">
          {error}
        </div>
      )}

      <section className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <article
              className="stat-card"
              key={card.label}
            >
              <div
                className={`stat-icon ${card.color}`}
              >
                <Icon size={22} />
              </div>

              <p className="stat-label">
                {card.label}
              </p>

              <strong className="stat-value">
                {card.value ?? '—'}
              </strong>
            </article>
          );
        })}
      </section>

      {data && (
        <>
          <section className="panel">
            <div className="panel-header">
              <h2>Recent Tasks</h2>

              <Link
                to="/tasks"
                className="text-link"
              >
                View all <ArrowRight size={16} />
              </Link>
            </div>

            <TaskTable
              tasks={data.tasks.slice(0, 5)}
              emptyMessage="No tasks have been created yet."
            />
          </section>

          <section className="panel">
            <div className="panel-header">
              <h2>Overdue Tasks</h2>

              <Link
                to="/overdue"
                className="text-link"
              >
                View all <ArrowRight size={16} />
              </Link>
            </div>

            <TaskTable
              tasks={data.overdue.slice(0, 5)}
              emptyMessage="You're all caught up. No overdue tasks."
            />
          </section>
        </>
      )}

    </div>
  );
}