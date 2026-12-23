import axios from 'axios';

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    'http://127.0.0.1:5000/api',
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function getTasks(params = {}, signal) {
  const response = await api.get('/tasks', {
    params,
    signal,
  });

  return response.data;
}

export async function getStats(signal) {
  const response = await api.get('/tasks/stats', {
    signal,
  });

  return response.data;
}

export async function getOverdueTasks(signal) {
  const response = await api.get('/tasks/overdue', {
    signal,
  });

  return response.data;
}

export async function createTask(task) {
  const response = await api.post('/tasks', task);

  return response.data;
}

export async function updateTask(id, task) {
  const response = await api.patch(
    `/tasks/${id}`,
    task
  );

  return response.data;
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
}

// Safely extract API validation and connection errors.
export function getApiError(error) {
  const data = error?.response?.data;

  const message =
    typeof data?.message === 'string'
      ? data.message
      : '';

  const details = Array.isArray(data?.errors)
    ? data.errors
        .filter(
          (item) =>
            typeof item === 'string' && item.trim()
        )
        .join(' ')
    : '';

  if (message && details) {
    return `${message}: ${details}`;
  }

  if (details) {
    return details;
  }

  if (message) {
    return message;
  }

  return 'Unable to connect to TaskFlow. Please try again.';
}

export default api;