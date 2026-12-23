import { Search, RotateCcw } from 'lucide-react';
import '../../styles/filters.css';

export default function TaskFilters({
  values,
  onChange,
  onApply,
  onReset,
  loading,
}) {
  function handleChange(event) {
    const { name, value } = event.target;

    onChange({
      ...values,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onApply(values);
  }

  return (
    <form
      className="filter-toolbar"
      onSubmit={handleSubmit}
    >
      <div className="filter-field search-field">
        <label htmlFor="task-search">
          Search tasks
        </label>

        <div className="search-input-wrapper">
          <Search size={18} />

          <input
            id="task-search"
            type="search"
            name="search"
            placeholder="Search title or description..."
            value={values.search}
            onChange={handleChange}
            maxLength={120}
          />
        </div>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-priority">
          Priority
        </label>

        <select
          id="filter-priority"
          name="priority"
          value={values.priority}
          onChange={handleChange}
        >
          <option value="">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-status">
          Status
        </label>

        <select
          id="filter-status"
          name="status"
          value={values.status}
          onChange={handleChange}
        >
          <option value="">All statuses</option>
          <option value="todo">To Do</option>
          <option value="in-progress">
            In Progress
          </option>
          <option value="done">Completed</option>
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-sort">
          Sort by
        </label>

        <select
          id="filter-sort"
          name="sort"
          value={values.sort}
          onChange={handleChange}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <div className="filter-actions">

        <button
          type="button"
          className="secondary-button"
          onClick={onReset}
          disabled={loading}
        >
          <RotateCcw size={16} />
          Reset
        </button>

        <button
          type="submit"
          className="primary-button"
          disabled={loading}
        >
          <Search size={16} />
          Apply Filters
        </button>

      </div>
    </form>
  );
}