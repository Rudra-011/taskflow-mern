import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import TasksPage from './pages/TasksPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>

          <Route index element={<Dashboard />} />

          <Route
            path="tasks"
            element={<TasksPage key="all" view="all" />}
          />

          <Route
            path="today"
            element={<TasksPage key="today" view="today" />}
          />

          <Route
            path="overdue"
            element={
              <TasksPage key="overdue" view="overdue" />
            }
          />

          <Route
            path="completed"
            element={
              <TasksPage key="completed" view="completed" />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}