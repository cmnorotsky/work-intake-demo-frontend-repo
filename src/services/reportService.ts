import type { GeneratedReport, Permission, ReportFilters, User } from '../types';
import { mockPermissions, mockSalesRecords } from '../data/mockData';
import { aggregateByDepartment } from './aggregation';

const permissions = [...mockPermissions];
const reports: GeneratedReport[] = [];
let reportIdCounter = 1;

export const reportService = {
  getPermission(userId: string): Permission | undefined {
    return permissions.find(p => p.userId === userId);
  },

  updatePermission(updated: Permission): void {
    const idx = permissions.findIndex(p => p.userId === updated.userId);
    if (idx >= 0) {
      permissions[idx] = updated;
    } else {
      permissions.push(updated);
    }
  },

  getAllPermissions(): Permission[] {
    return [...permissions];
  },

  canView(userId: string): boolean {
    return permissions.find(p => p.userId === userId)?.canView ?? false;
  },

  canGenerate(userId: string): boolean {
    return permissions.find(p => p.userId === userId)?.canGenerate ?? false;
  },

  getAccessibleDepartments(userId: string): string[] {
    return permissions.find(p => p.userId === userId)?.departments ?? [];
  },

  generateReport(user: User, filters: ReportFilters): GeneratedReport {
    const accessible = this.getAccessibleDepartments(user.id);
    const allowedDepts = filters.departments.length > 0
      ? filters.departments.filter(d => accessible.includes(d))
      : accessible;

    const summaries = aggregateByDepartment(mockSalesRecords, { ...filters, departments: allowedDepts });
    const report: GeneratedReport = {
      id: String(reportIdCounter++),
      title: `Monthly Sales Report - ${filters.year}${filters.month ? ` Month ${filters.month}` : ''}`,
      generatedAt: new Date().toISOString(),
      generatedBy: user.name,
      filters: { ...filters, departments: allowedDepts },
      summaries,
      status: 'ready',
    };
    reports.push(report);
    return report;
  },

  getReports(): GeneratedReport[] {
    return [...reports].reverse();
  },
};
