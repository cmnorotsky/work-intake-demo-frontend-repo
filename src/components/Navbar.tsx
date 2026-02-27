import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-brand">
        <span className="navbar-logo">📊</span>
        <span className="navbar-title">Sales Reports</span>
      </div>
      <div className="navbar-links">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Dashboard
        </NavLink>
        <NavLink to="/reports" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Reports
        </NavLink>
        <NavLink to="/generate" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Generate
        </NavLink>
        {currentUser?.role === 'admin' && (
          <NavLink to="/permissions" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Permissions
          </NavLink>
        )}
      </div>
      <div className="navbar-user">
        {currentUser && (
          <>
            <span className="user-info">
              <span className="user-name">{currentUser.name}</span>
              <span className={`user-role role-${currentUser.role}`}>{currentUser.role}</span>
            </span>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
