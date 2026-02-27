export type Role = 'admin' | 'manager' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  departments: string[];
}

export interface Permission {
  userId: string;
  canGenerate: boolean;
  canView: boolean;
  departments: string[];
}

export interface SalesRecord {
  id: string;
  department: string;
  month: number;
  year: number;
  revenue: number;
  units: number;
  team: string;
}

export interface DepartmentSummary {
  department: string;
  totalRevenue: number;
  totalUnits: number;
  monthlyData: { month: string; revenue: number; units: number }[];
  teams: TeamSummary[];
}

export interface TeamSummary {
  team: string;
  department: string;
  totalRevenue: number;
  totalUnits: number;
}

export interface ReportFilters {
  year: number;
  month?: number;
  departments: string[];
}

export interface GeneratedReport {
  id: string;
  title: string;
  generatedAt: string;
  generatedBy: string;
  filters: ReportFilters;
  summaries: DepartmentSummary[];
  status: 'generating' | 'ready' | 'failed';
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: 'view_report' | 'generate_report' | 'update_permission';
  timestamp: string;
  details: string;
}
