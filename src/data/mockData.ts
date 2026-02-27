import type { SalesRecord, User, Permission, AuditLog } from '../types';

export const DEPARTMENTS = ['Electronics', 'Apparel', 'Home & Garden', 'Sports', 'Books'];
export const TEAMS: Record<string, string[]> = {
  Electronics: ['Mobile', 'Computers', 'Accessories'],
  Apparel: ['Mens', 'Womens', 'Kids'],
  'Home & Garden': ['Furniture', 'Garden', 'Kitchen'],
  Sports: ['Outdoor', 'Fitness', 'Team Sports'],
  Books: ['Fiction', 'Non-Fiction', 'Academic'],
};

const MONTHS = 12;
const YEAR = 2024;

let recordId = 1;
export const mockSalesRecords: SalesRecord[] = DEPARTMENTS.flatMap(dept =>
  (TEAMS[dept] || []).flatMap(team =>
    Array.from({ length: MONTHS }, (_, i) => ({
      id: String(recordId++),
      department: dept,
      team,
      month: i + 1,
      year: YEAR,
      revenue: Math.round(10000 + Math.random() * 90000),
      units: Math.round(50 + Math.random() * 950),
    }))
  )
);

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Alice Admin',
    email: 'alice@example.com',
    role: 'admin',
    departments: DEPARTMENTS,
  },
  {
    id: 'u2',
    name: 'Bob Manager',
    email: 'bob@example.com',
    role: 'manager',
    departments: ['Electronics', 'Apparel'],
  },
  {
    id: 'u3',
    name: 'Carol Viewer',
    email: 'carol@example.com',
    role: 'viewer',
    departments: ['Electronics'],
  },
  {
    id: 'u4',
    name: 'Dave Manager',
    email: 'dave@example.com',
    role: 'manager',
    departments: ['Sports', 'Books', 'Home & Garden'],
  },
];

export const mockPermissions: Permission[] = [
  { userId: 'u1', canGenerate: true, canView: true, departments: DEPARTMENTS },
  { userId: 'u2', canGenerate: true, canView: true, departments: ['Electronics', 'Apparel'] },
  { userId: 'u3', canGenerate: false, canView: true, departments: ['Electronics'] },
  { userId: 'u4', canGenerate: true, canView: true, departments: ['Sports', 'Books', 'Home & Garden'] },
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'a1',
    userId: 'u1',
    userName: 'Alice Admin',
    action: 'generate_report',
    timestamp: '2024-12-01T09:00:00Z',
    details: 'Generated report for all departments, Dec 2024',
  },
  {
    id: 'a2',
    userId: 'u2',
    userName: 'Bob Manager',
    action: 'view_report',
    timestamp: '2024-12-02T10:30:00Z',
    details: 'Viewed Electronics report',
  },
  {
    id: 'a3',
    userId: 'u1',
    userName: 'Alice Admin',
    action: 'update_permission',
    timestamp: '2024-12-03T11:00:00Z',
    details: 'Updated permissions for Carol Viewer',
  },
];
