"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { User } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: () => void;
  loginWithPassword: (email: string, password?: string) => void;
  logout: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Simulate checking for a logged-in user in session storage
    const storedUser = sessionStorage.getItem('autospa-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      if (pathname === '/') {
        router.replace('/dashboard');
      }
    } else {
      if (pathname !== '/') {
         router.replace('/');
      }
    }
    setLoading(false);
  }, [router, pathname]);

  const login = () => {
    const mockUser: User = {
      name: 'Alex Doe',
      email: 'alex.doe@example.com',
      avatar: 'https://picsum.photos/seed/user/100/100',
    };
    sessionStorage.setItem('autospa-user', JSON.stringify(mockUser));
    setUser(mockUser);
    router.push('/dashboard');
  };

  const loginWithPassword = (email: string, password?: string) => {
    // In a real app, you'd validate the password. Here we'll just use the email to create a user.
    const mockUser: User = {
      name: email.split('@')[0].replace(/^\w/, c => c.toUpperCase()),
      email: email,
      avatar: `https://picsum.photos/seed/${email}/100/100`,
    };
    sessionStorage.setItem('autospa-user', JSON.stringify(mockUser));
    setUser(mockUser);
    router.push('/dashboard');
  }

  const logout = () => {
    sessionStorage.removeItem('autospa-user');
    setUser(null);
    router.push('/');
  };
  
  const isAuthenticated = !!user;

  if (loading) {
    return (
        <div className="flex flex-col h-screen p-8">
            <Skeleton className="h-16 w-1/4 mb-8" />
            <div className="flex-1 grid grid-cols-4 gap-8">
                <Skeleton className="col-span-1 h-full" />
                <div className="col-span-3 flex flex-col gap-8">
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-64 w-full" />
                    <Skeleton className="flex-1 w-full" />
                </div>
            </div>
        </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, loginWithPassword, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
