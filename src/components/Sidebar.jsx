import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const links = [
  { to: '/', icon: '🏠', label: 'Dashboard', end: true },
  { to: '/pets', icon: '🐾', label: 'All Pets' },
  { to: '/add', icon: '➕', label: 'Add Pet' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">🏥</span>
        <div>
          <h1>Mini Clinic</h1>
          <span>Pet Profile Manager</span>
        </div>
      </div>
      <nav>
        {links.map(({ to, icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <span className="nav-icon">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
