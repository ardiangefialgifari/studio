
"use client";

import React, { createContext, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  Auth,
  User,
} from 'firebase/auth';
import { useFirebase, useUser } from '@/firebase';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loginWithGoogle: () => void;
  loginWithPassword: (email: string, password?: string) => void;
  logout: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const { auth } = useFirebase();
  const { user, isUserLoading, userError } = useUser();

  const loginWithGoogle = async () => {
    if (!auth) return;
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      router.push('/dashboard');
    } catch (error: any) {
      // Don't log an error if the user cancels the popup
      if (error.code === 'auth/cancelled-popup-request') {
        return;
      }
      console.error("Google sign-in error", error);
      // Handle other errors, e.g., show a toast notification
    }
  };

  const loginWithPassword = async (email: string, password?: string) => {
    if (!auth || !password) return;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/dashboard');
    } catch (error: any) {
      if (error.code === 'auth/user-not-found') {
        // If user not found, create a new account
        try {
          await createUserWithEmailAndPassword(auth, email, password);
          router.push('/dashboard');
        } catch (createError) {
          console.error("Error creating user:", createError);
        }
      } else {
        console.error("Error signing in:", error);
      }
    }
  };

  const logout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error("Sign-out error", error);
    }
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loginWithGoogle, loginWithPassword, logout, loading: isUserLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
