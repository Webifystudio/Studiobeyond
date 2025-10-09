
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

const ADMIN_EMAIL = 'clixforbusiness@gmail.com';

interface User {
  uid: string;
  email: string;
}

interface AdminAuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, pass: string) => Promise<boolean>;
  signOut: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Mock auto-login
    const loggedInUser = localStorage.getItem('admin-user');
    if (loggedInUser) {
      const parsedUser = JSON.parse(loggedInUser);
      if (parsedUser.email === ADMIN_EMAIL) {
        setUser(parsedUser);
      }
    }
    setLoading(false);
  }, []);

  const signIn = async (email: string, pass: string): Promise<boolean> => {
    setLoading(true);
    // In a real app, you'd call Firebase here.
    // We'll mock it.
    return new Promise(resolve => {
        setTimeout(() => {
            if (email.toLowerCase() === ADMIN_EMAIL) {
                const newUser: User = { uid: 'admin123', email: ADMIN_EMAIL };
                setUser(newUser);
                localStorage.setItem('admin-user', JSON.stringify(newUser));
                setLoading(false);
                resolve(true);
            } else {
                setLoading(false);
                resolve(false);
            }
        }, 1000);
    });
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('admin-user');
    router.push('/admin/login');
  };

  return (
    <AdminAuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};
