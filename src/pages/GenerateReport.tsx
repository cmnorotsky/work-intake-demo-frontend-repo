import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { reportService } from '../services/reportService';
import type { GeneratedReport, ReportFilters } from '../types';
import { DEPARTMENTS } from '../data/mockData';
import DepartmentCard from '../components/DepartmentCard';
import './GenerateReport.css';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function GenerateReport() {
  const { currentUser, canGenerate, accessibleDepartments } = useAuth();
  const [year, setYear] = useState(2024);
  const [month, setMonth] = useState<number | undefined>(undefined);
  const [selectedDepts, setSelectedDepts] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [report, setReport] = useState<GeneratedReport | null>(null);
  const [history, setHistory] = useState<GeneratedReport[]>(() => reportService.getReports());

  const availableDepts = DEPARTMENTS.filter(d => accessibleDepartments.includes(d));

  const toggleDept = (dept: string) => {
    setSelectedDepts(prev =>
      prev.includes(dept) ? prev.filter(d => d !== dept) : [...prev, dept]
    );
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    setGenerating(true);
    setReport(null);

    await new Promise(r => setTimeout(r, 800));

    const filters: ReportFilters = {
      year,
      month,
      departments: selectedDepts.length > 0 ? selectedDepts : accessibleDepartments,
    };
    const generated = reportService.generateReport(currentUser, filters);
    setReport(generated);
    setHistory(reportService.getReports());
    setGenerating(false);
  };

  if (!canGenerate) {
    return (
      <div className="access-denied">
        <div className="access-denied-icon">🚫</div>
        <h2>Access Denied</h2>
        <p>You do not have permission to generate reports.</p>
        <p className="http-code">HTTP 403 Forbidden</p>
      </div>
    );
  }

  return (
    <div className="generate-page">
      <div className="page-header">
        <div>
          <h1>Generate Report</h1>
          <p className="page-subtitle">Create an on-demand sales report ({'<'}30 seconds)</p>
        </div>
      </div>

      <div className="generate-layout">
        <div className="generate-form-panel">
          <h2>Report Configuration</h2>
          <form onSubmit={handleGenerate} className="generate-form">
            <div className="form-field">
              <label htmlFor="report-year">Year</label>
              <select
                id="report-year"
                value={year}
                onChange={e => setYear(Number(e.target.value))}
              >
                {[2024, 2023, 2022].map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="report-month">Month</label>
              <select
                id="report-month"
                value={month ?? ''}
                onChange={e => setMonth(e.target.value ? Number(e.target.value) : undefined)}
              >
                <option value="">Full Year</option>
                {MONTH_NAMES.map((m, i) => (
                  <option key={m} value={i + 1}>{m}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>Departments</label>
              <div className="dept-checkboxes-form">
                {availableDepts.map(dept => (
                  <label key={dept} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectedDepts.includes(dept)}
                      onChange={() => toggleDept(dept)}
                    />
                    {dept}
                  </label>
                ))}
              </div>
              <p className="field-hint">Leave unchecked to include all accessible departments</p>
            </div>

            <button
              type="submit"
              className="btn-generate"
              disabled={generating}
              aria-busy={generating}
            >
              {generating ? (
                <><span className="spinner" aria-hidden="true" /> Generating…</>
              ) : (
                '⚡ Generate Report'
              )}
            </button>
          </form>
        </div>

        <div className="generate-history-panel">
          <h2>Recent Reports</h2>
          {history.length === 0 ? (
            <p className="empty-hint">No reports generated yet</p>
          ) : (
            <ul className="report-history-list">
              {history.map(r => (
                <li key={r.id} className="history-item">
                  <div className="history-title">{r.title}</div>
                  <div className="history-meta">
                    By {r.generatedBy} · {new Date(r.generatedAt).toLocaleString()}
                  </div>
                  <div className="history-depts">
                    {r.filters.departments.map(d => (
                      <span key={d} className="dept-chip">{d}</span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {generating && (
        <div className="generating-overlay" aria-live="polite">
          <div className="generating-box">
            <div className="spinner-large" />
            <p>Aggregating data across departments…</p>
          </div>
        </div>
      )}

      {report && (
        <div className="report-result" aria-label="Generated report">
          <div className="report-result-header">
            <h2>{report.title}</h2>
            <div className="report-meta">
              Generated by {report.generatedBy} · {new Date(report.generatedAt).toLocaleString()}
            </div>
          </div>
          <div className="dept-cards-grid">
            {report.summaries.map(s => (
              <DepartmentCard key={s.department} summary={s} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
