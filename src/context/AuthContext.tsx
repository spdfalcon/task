'use client';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { AuthUser } from '@/types/user';

interface AuthContextValue {
  user: AuthUser | null;
  login: (u: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem('auth_user') : null;
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    login: (u) => {
      setUser(u);
      localStorage.setItem('auth_user', JSON.stringify(u));
    },
    logout: () => {
      setUser(null);
      localStorage.removeItem('auth_user');
    }
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
} 