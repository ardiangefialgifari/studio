"use client"

import { useContext } from 'react';
import { AuthContext } from '@/context/auth-context';
import type { User } from 'firebase/auth';

interface AuthHook {
  user: User | null;
  isAuthenticated: boolean;
  loginWithGoogle: () => void;
  loginWithPassword: (email: string, password?: string) => void;
  logout: () => void;
  loading: boolean;
}

export const useAuth = (): AuthHook => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
