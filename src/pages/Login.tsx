import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockUsers } from '../data/mockData';
import './Login.css';

export default function Login() {
  const [selectedUserId, setSelectedUserId] = useState(mockUsers[0].id);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(selectedUserId)) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">📊</div>
        <h1 className="login-title">Sales Report Portal</h1>
        <p className="login-subtitle">Monthly Sales Report by Department</p>
        <form onSubmit={handleLogin} className="login-form">
          <label htmlFor="user-select" className="login-label">Sign in as</label>
          <select
            id="user-select"
            className="login-select"
            value={selectedUserId}
            onChange={e => setSelectedUserId(e.target.value)}
          >
            {mockUsers.map(u => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.role})
              </option>
            ))}
          </select>
          <button type="submit" className="login-btn">Sign In</button>
        </form>
        <p className="login-hint">Select a user role to explore different permission levels</p>
      </div>
    </div>
  );
}
