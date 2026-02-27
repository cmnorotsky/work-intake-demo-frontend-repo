import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User } from '../types';
import { mockUsers } from '../data/mockData';
import { reportService } from '../services/reportService';

interface AuthContextType {
  currentUser: User | null;
  login: (userId: string) => boolean;
  logout: () => void;
  canView: boolean;
  canGenerate: boolean;
  accessibleDepartments: string[];
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(mockUsers[0]);

  const login = (userId: string): boolean => {
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => setCurrentUser(null);

  const canView = currentUser ? reportService.canView(currentUser.id) : false;
  const canGenerate = currentUser ? reportService.canGenerate(currentUser.id) : false;
  const accessibleDepartments = currentUser
    ? reportService.getAccessibleDepartments(currentUser.id)
    : [];

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, canView, canGenerate, accessibleDepartments }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
