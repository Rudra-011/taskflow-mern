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
  const response = await api.patch(`/tasks/${id}`, task);
  return response.data;
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
}

export function getApiError(error) {
  return (
    error.response?.data?.message ||
    'Unable to connect to TaskFlow. Please try again.'
  );
}

export default api;