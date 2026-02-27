import { describe, it, expect } from 'vitest';
import { reportService } from '../services/reportService';
import { mockUsers } from '../data/mockData';

describe('reportService', () => {
  it('returns permission for known user', () => {
    const perm = reportService.getPermission('u1');
    expect(perm).toBeDefined();
    expect(perm?.canView).toBe(true);
    expect(perm?.canGenerate).toBe(true);
  });

  it('returns undefined for unknown user', () => {
    expect(reportService.getPermission('unknown')).toBeUndefined();
  });

  it('canView returns false for user without permission', () => {
    expect(reportService.canView('unknown')).toBe(false);
  });

  it('canGenerate returns false for viewer', () => {
    expect(reportService.canGenerate('u3')).toBe(false);
  });

  it('canGenerate returns true for manager', () => {
    expect(reportService.canGenerate('u2')).toBe(true);
  });

  it('getAccessibleDepartments returns correct departments for manager', () => {
    const depts = reportService.getAccessibleDepartments('u2');
    expect(depts).toContain('Electronics');
    expect(depts).toContain('Apparel');
    expect(depts).not.toContain('Sports');
  });

  it('generateReport creates a report with correct title', () => {
    const user = mockUsers[0];
    const report = reportService.generateReport(user, { year: 2024, departments: [] });
    expect(report.title).toContain('2024');
    expect(report.status).toBe('ready');
    expect(report.generatedBy).toBe(user.name);
  });

  it('generateReport restricts departments to accessible ones', () => {
    const manager = mockUsers[1];
    const report = reportService.generateReport(manager, {
      year: 2024,
      departments: ['Electronics', 'Sports'],
    });
    expect(report.filters.departments).toContain('Electronics');
    expect(report.filters.departments).not.toContain('Sports');
  });

  it('updatePermission modifies existing permission', () => {
    const original = reportService.getPermission('u3')!;
    reportService.updatePermission({ ...original, canGenerate: true });
    expect(reportService.canGenerate('u3')).toBe(true);
    reportService.updatePermission({ ...original, canGenerate: false });
  });

  it('getReports returns list of reports', () => {
    const user = mockUsers[0];
    reportService.generateReport(user, { year: 2024, departments: [] });
    const reports = reportService.getReports();
    expect(reports.length).toBeGreaterThan(0);
  });
});
