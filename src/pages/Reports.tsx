import { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { DEPARTMENTS } from '../data/mockData';
import { mockSalesRecords } from '../data/mockData';
import { aggregateByDepartment } from '../services/aggregation';
import DepartmentCard from '../components/DepartmentCard';
import './Reports.css';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function Reports() {
  const { canView, accessibleDepartments } = useAuth();
  const [selectedYear] = useState(2024);
  const [selectedMonth, setSelectedMonth] = useState<number | undefined>(undefined);
  const [selectedDepts, setSelectedDepts] = useState<string[]>([]);

  const availableDepts = DEPARTMENTS.filter(d => accessibleDepartments.includes(d));

  const filters = useMemo(() => ({
    year: selectedYear,
    month: selectedMonth,
    departments: selectedDepts.length > 0 ? selectedDepts : accessibleDepartments,
  }), [selectedYear, selectedMonth, selectedDepts, accessibleDepartments]);

  const summaries = useMemo(() => {
    if (!canView) return [];
    return aggregateByDepartment(mockSalesRecords, filters);
  }, [canView, filters]);

  const toggleDept = (dept: string) => {
    setSelectedDepts(prev =>
      prev.includes(dept) ? prev.filter(d => d !== dept) : [...prev, dept]
    );
  };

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
    <div className="reports-page">
      <div className="page-header">
        <div>
          <h1>Sales Reports</h1>
          <p className="page-subtitle">Monthly Sales by Department · {selectedYear}</p>
        </div>
      </div>

      <div className="filters-panel" aria-label="Report filters">
        <div className="filter-group">
          <label className="filter-label">Month</label>
          <select
            className="filter-select"
            value={selectedMonth ?? ''}
            onChange={e => setSelectedMonth(e.target.value ? Number(e.target.value) : undefined)}
            aria-label="Filter by month"
          >
            <option value="">All Months</option>
            {MONTH_NAMES.map((m, i) => (
              <option key={m} value={i + 1}>{m}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Departments</label>
          <div className="dept-checkboxes">
            {availableDepts.map(dept => (
              <label key={dept} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={selectedDepts.includes(dept)}
                  onChange={() => toggleDept(dept)}
                  aria-label={`Filter ${dept}`}
                />
                {dept}
              </label>
            ))}
            {selectedDepts.length > 0 && (
              <button className="btn-clear" onClick={() => setSelectedDepts([])}>
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {summaries.length === 0 ? (
        <div className="empty-state">
          <p>No data found for the selected filters.</p>
        </div>
      ) : (
        <div className="dept-cards-grid">
          {summaries.map(s => (
            <DepartmentCard key={s.department} summary={s} />
          ))}
        </div>
      )}
    </div>
  );
}
