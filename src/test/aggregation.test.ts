import { describe, it, expect } from 'vitest';
import { aggregateByDepartment } from '../services/aggregation';
import type { SalesRecord, ReportFilters } from '../types';

const sampleRecords: SalesRecord[] = [
  { id: '1', department: 'Electronics', team: 'Mobile', month: 1, year: 2024, revenue: 10000, units: 100 },
  { id: '2', department: 'Electronics', team: 'Mobile', month: 2, year: 2024, revenue: 20000, units: 200 },
  { id: '3', department: 'Apparel', team: 'Mens', month: 1, year: 2024, revenue: 5000, units: 50 },
  { id: '4', department: 'Electronics', team: 'Computers', month: 1, year: 2024, revenue: 15000, units: 75 },
];

describe('aggregateByDepartment', () => {
  it('groups records by department', () => {
    const filters: ReportFilters = { year: 2024, departments: [] };
    const result = aggregateByDepartment(sampleRecords, filters);
    const depts = result.map(r => r.department).sort();
    expect(depts).toEqual(['Apparel', 'Electronics']);
  });

  it('calculates total revenue per department', () => {
    const filters: ReportFilters = { year: 2024, departments: ['Electronics'] };
    const result = aggregateByDepartment(sampleRecords, filters);
    expect(result).toHaveLength(1);
    expect(result[0].department).toBe('Electronics');
    expect(result[0].totalRevenue).toBe(45000);
  });

  it('calculates total units per department', () => {
    const filters: ReportFilters = { year: 2024, departments: ['Electronics'] };
    const result = aggregateByDepartment(sampleRecords, filters);
    expect(result[0].totalUnits).toBe(375);
  });

  it('filters by month', () => {
    const filters: ReportFilters = { year: 2024, month: 1, departments: [] };
    const result = aggregateByDepartment(sampleRecords, filters);
    const electronics = result.find(r => r.department === 'Electronics');
    expect(electronics?.totalRevenue).toBe(25000);
  });

  it('filters by year', () => {
    const filters: ReportFilters = { year: 2023, departments: [] };
    const result = aggregateByDepartment(sampleRecords, filters);
    expect(result).toHaveLength(0);
  });

  it('includes monthly breakdown in results', () => {
    const filters: ReportFilters = { year: 2024, departments: ['Electronics'] };
    const result = aggregateByDepartment(sampleRecords, filters);
    expect(result[0].monthlyData).toHaveLength(2);
    const jan = result[0].monthlyData.find(m => m.month === 'Jan');
    expect(jan?.revenue).toBe(25000);
  });

  it('includes team breakdown', () => {
    const filters: ReportFilters = { year: 2024, departments: ['Electronics'] };
    const result = aggregateByDepartment(sampleRecords, filters);
    const teams = result[0].teams.map(t => t.team).sort();
    expect(teams).toEqual(['Computers', 'Mobile']);
  });

  it('returns empty array when no records match', () => {
    const filters: ReportFilters = { year: 2024, departments: ['NonExistent'] };
    const result = aggregateByDepartment(sampleRecords, filters);
    expect(result).toHaveLength(0);
  });
});
