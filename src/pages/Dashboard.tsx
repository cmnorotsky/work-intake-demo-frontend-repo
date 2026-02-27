import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockSalesRecords } from '../data/mockData';
import { aggregateByDepartment } from '../services/aggregation';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend,
} from 'recharts';
import './Dashboard.css';

export default function Dashboard() {
  const { currentUser, canView, accessibleDepartments } = useAuth();
  const navigate = useNavigate();

  const summaries = useMemo(() => {
    if (!canView) return [];
    return aggregateByDepartment(mockSalesRecords, {
      year: 2024,
      departments: accessibleDepartments,
    });
  }, [canView, accessibleDepartments]);

  const totalRevenue = summaries.reduce((s, d) => s + d.totalRevenue, 0);
  const totalUnits = summaries.reduce((s, d) => s + d.totalUnits, 0);

  const deptRevenueData = summaries.map(s => ({
    department: s.department,
    revenue: s.totalRevenue,
    units: s.totalUnits,
  }));

  if (!canView) {
    return (
      <div className="access-denied">
        <div className="access-denied-icon">🚫</div>
        <h2>Access Denied</h2>
        <p>You do not have permission to view sales reports.</p>
        <p className="http-code">HTTP 403 Forbidden</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">Overview for {currentUser?.name} · 2024</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/generate')}>
          Generate Report
        </button>
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <span className="summary-icon">💰</span>
          <div>
            <div className="summary-label">Total Revenue</div>
            <div className="summary-value">
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 }).format(totalRevenue)}
            </div>
          </div>
        </div>
        <div className="summary-card">
          <span className="summary-icon">📦</span>
          <div>
            <div className="summary-label">Total Units Sold</div>
            <div className="summary-value">{totalUnits.toLocaleString()}</div>
          </div>
        </div>
        <div className="summary-card">
          <span className="summary-icon">🏢</span>
          <div>
            <div className="summary-label">Departments</div>
            <div className="summary-value">{summaries.length}</div>
          </div>
        </div>
        <div className="summary-card">
          <span className="summary-icon">📅</span>
          <div>
            <div className="summary-label">Report Year</div>
            <div className="summary-value">2024</div>
          </div>
        </div>
      </div>

      <div className="chart-section">
        <h2>Revenue by Department</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={deptRevenueData} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="department" tick={{ fontSize: 12 }} />
            <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => [`$${Number(v ?? 0).toLocaleString()}`, 'Revenue']} />
            <Legend />
            <Bar dataKey="revenue" name="Revenue" fill="#1e3a5f" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="dept-list">
        <h2>Department Summary</h2>
        <table className="dept-table" aria-label="Department revenue summary">
          <thead>
            <tr>
              <th>Department</th>
              <th>Revenue</th>
              <th>Units</th>
              <th>Avg Monthly Revenue</th>
            </tr>
          </thead>
          <tbody>
            {summaries.map(s => (
              <tr key={s.department}>
                <td><strong>{s.department}</strong></td>
                <td>${s.totalRevenue.toLocaleString()}</td>
                <td>{s.totalUnits.toLocaleString()}</td>
                <td>${Math.round(s.totalRevenue / 12).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
