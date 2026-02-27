import type { SalesRecord, DepartmentSummary, TeamSummary, ReportFilters } from '../types';

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export function aggregateByDepartment(
  records: SalesRecord[],
  filters: ReportFilters
): DepartmentSummary[] {
  const filtered = records.filter(r => {
    if (r.year !== filters.year) return false;
    if (filters.month !== undefined && r.month !== filters.month) return false;
    if (filters.departments.length > 0 && !filters.departments.includes(r.department)) return false;
    return true;
  });

  const deptMap = new Map<string, SalesRecord[]>();
  filtered.forEach(r => {
    if (!deptMap.has(r.department)) deptMap.set(r.department, []);
    deptMap.get(r.department)!.push(r);
  });

  return Array.from(deptMap.entries()).map(([dept, recs]) => {
    const totalRevenue = recs.reduce((s, r) => s + r.revenue, 0);
    const totalUnits = recs.reduce((s, r) => s + r.units, 0);

    const monthlyMap = new Map<number, { revenue: number; units: number }>();
    recs.forEach(r => {
      const cur = monthlyMap.get(r.month) ?? { revenue: 0, units: 0 };
      monthlyMap.set(r.month, {
        revenue: cur.revenue + r.revenue,
        units: cur.units + r.units,
      });
    });
    const monthlyData = Array.from(monthlyMap.entries())
      .sort(([a], [b]) => a - b)
      .map(([month, data]) => ({
        month: MONTH_NAMES[month - 1],
        ...data,
      }));

    const teamMap = new Map<string, TeamSummary>();
    recs.forEach(r => {
      const cur = teamMap.get(r.team) ?? { team: r.team, department: dept, totalRevenue: 0, totalUnits: 0 };
      teamMap.set(r.team, {
        ...cur,
        totalRevenue: cur.totalRevenue + r.revenue,
        totalUnits: cur.totalUnits + r.units,
      });
    });
    const teams = Array.from(teamMap.values());

    return { department: dept, totalRevenue, totalUnits, monthlyData, teams };
  });
}
