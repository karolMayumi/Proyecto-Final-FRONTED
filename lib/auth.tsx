'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { User } from './api';

const USERS: Record<string, User> = {
  administrador: { id: 1, name: 'Admin', email: 'admin@test.com', role: 'administrador' },
  estudiante: { id: 2, name: 'Estudiante', email: 'estudiante@test.com', role: 'estudiante' },
  supervisor: { id: 3, name: 'Supervisor', email: 'supervisor@test.com', role: 'supervisor' },
  encargado: { id: 4, name: 'Encargado', email: 'encargado@test.com', role: 'encargado' },
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const stored = typeof window !== 'undefined' && localStorage.getItem('auth_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const found = Object.values(USERS).find(u => u.email === email);
    if (!found) throw new Error('Credenciales inválidas');
    localStorage.setItem('auth_user', JSON.stringify(found));
    setUser(found);
  };

  const logout = () => {
    localStorage.removeItem('auth_user');
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
