import { NavLink, Outlet } from 'react-router-dom';

import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  Clock3,
  CircleCheck,
  Check,
} from 'lucide-react';

const navigation = [
  {
    label: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    label: 'All Tasks',
    path: '/tasks',
    icon: ListTodo,
  },
  {
    label: 'Today',
    path: '/today',
    icon: CalendarDays,
  },
  {
    label: 'Overdue',
    path: '/overdue',
    icon: Clock3,
  },
  {
    label: 'Completed',
    path: '/completed',
    icon: CircleCheck,
  },
];

export default function AppLayout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">

        <NavLink to="/" className="brand">
          <div className="brand-icon">
            <Check size={23} strokeWidth={3} />
          </div>

          <div className="brand-name">
            TaskFlow
          </div>
        </NavLink>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={19} />

                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}