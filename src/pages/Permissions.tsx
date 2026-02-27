import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { reportService } from '../services/reportService';
import type { Permission } from '../types';
import { mockUsers, DEPARTMENTS, mockAuditLogs } from '../data/mockData';
import './Permissions.css';

export default function Permissions() {
  const { currentUser } = useAuth();
  const [permissions, setPermissions] = useState<Permission[]>(() =>
    reportService.getAllPermissions()
  );
  const [saved, setSaved] = useState<string | null>(null);

  if (currentUser?.role !== 'admin') {
    return (
      <div className="access-denied">
        <div className="access-denied-icon">🚫</div>
        <h2>Access Denied</h2>
        <p>Only administrators can manage permissions.</p>
        <p className="http-code">HTTP 403 Forbidden</p>
      </div>
    );
  }

  const updatePerm = (userId: string, field: keyof Permission, value: unknown) => {
    setPermissions(prev =>
      prev.map(p => p.userId === userId ? { ...p, [field]: value } : p)
    );
  };

  const toggleDept = (userId: string, dept: string) => {
    setPermissions(prev =>
      prev.map(p => {
        if (p.userId !== userId) return p;
        const depts = p.departments.includes(dept)
          ? p.departments.filter(d => d !== dept)
          : [...p.departments, dept];
        return { ...p, departments: depts };
      })
    );
  };

  const savePermission = (userId: string) => {
    const perm = permissions.find(p => p.userId === userId);
    if (perm) {
      reportService.updatePermission(perm);
      setSaved(userId);
      setTimeout(() => setSaved(null), 2000);
    }
  };

  return (
    <div className="permissions-page">
      <div className="page-header">
        <div>
          <h1>Permission Management</h1>
          <p className="page-subtitle">Manage who can view and generate reports</p>
        </div>
      </div>

      <div className="permissions-grid">
        {mockUsers.map(user => {
          const perm = permissions.find(p => p.userId === user.id) ?? {
            userId: user.id,
            canGenerate: false,
            canView: false,
            departments: [],
          };

          return (
            <div key={user.id} className="perm-card" data-testid={`perm-card-${user.id}`}>
              <div className="perm-card-header">
                <div className="perm-user-info">
                  <span className="perm-user-name">{user.name}</span>
                  <span className="perm-user-email">{user.email}</span>
                </div>
                <span className={`user-role role-${user.role}`}>{user.role}</span>
              </div>

              <div className="perm-toggles">
                <label className="toggle-label">
                  <input
                    type="checkbox"
                    checked={perm.canView}
                    onChange={e => updatePerm(user.id, 'canView', e.target.checked)}
                    aria-label={`Allow ${user.name} to view reports`}
                  />
                  <span>Can View Reports</span>
                </label>
                <label className="toggle-label">
                  <input
                    type="checkbox"
                    checked={perm.canGenerate}
                    onChange={e => updatePerm(user.id, 'canGenerate', e.target.checked)}
                    aria-label={`Allow ${user.name} to generate reports`}
                  />
                  <span>Can Generate Reports</span>
                </label>
              </div>

              <div className="perm-depts">
                <div className="perm-depts-label">Accessible Departments</div>
                <div className="dept-checkboxes">
                  {DEPARTMENTS.map(dept => (
                    <label key={dept} className="checkbox-label small">
                      <input
                        type="checkbox"
                        checked={perm.departments.includes(dept)}
                        onChange={() => toggleDept(user.id, dept)}
                        aria-label={`${user.name} access to ${dept}`}
                      />
                      {dept}
                    </label>
                  ))}
                </div>
              </div>

              <div className="perm-actions">
                <button
                  className="btn-save"
                  onClick={() => savePermission(user.id)}
                  aria-label={`Save permissions for ${user.name}`}
                >
                  {saved === user.id ? '✓ Saved' : 'Save Changes'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="audit-section">
        <h2>Audit Log</h2>
        <table className="audit-table" aria-label="Permission audit log">
          <thead>
            <tr>
              <th>User</th>
              <th>Action</th>
              <th>Details</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {mockAuditLogs.map(log => (
              <tr key={log.id}>
                <td>{log.userName}</td>
                <td><span className={`action-badge action-${log.action}`}>{log.action.replace(/_/g, ' ')}</span></td>
                <td>{log.details}</td>
                <td>{new Date(log.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
