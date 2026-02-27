import type { DepartmentSummary } from '../types';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import './DepartmentCard.css';

interface Props {
  summary: DepartmentSummary;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function DepartmentCard({ summary }: Props) {
  const formattedRevenue = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(summary.totalRevenue);

  return (
    <div className="dept-card" data-testid={`dept-card-${summary.department}`}>
      <div className="dept-card-header">
        <h3 className="dept-name">{summary.department}</h3>
        <div className="dept-stats">
          <span className="stat-revenue">{formattedRevenue}</span>
          <span className="stat-units">{summary.totalUnits.toLocaleString()} units</span>
        </div>
      </div>

      <div className="dept-chart">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={summary.monthlyData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v) => [`$${Number(v ?? 0).toLocaleString()}`, 'Revenue']} />
            <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="teams-section">
        <h4>Teams</h4>
        <table className="teams-table" aria-label={`${summary.department} teams`}>
          <thead>
            <tr><th>Team</th><th>Revenue</th><th>Units</th></tr>
          </thead>
          <tbody>
            {summary.teams.map((team, i) => (
              <tr key={team.team} style={{ borderLeft: `3px solid ${COLORS[i % COLORS.length]}` }}>
                <td>{team.team}</td>
                <td>${team.totalRevenue.toLocaleString()}</td>
                <td>{team.totalUnits.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
