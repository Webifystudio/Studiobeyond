
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut as firebaseSignOut, User } from 'firebase/auth';
import { initializeFirebase } from '@/firebase';
import { getRole, type RoleData, type PermissionId } from '@/lib/firebase/roles';

const SUPER_ADMIN_EMAIL = 'clixforbusiness@gmail.com';

interface AdminAuthContextType {
  user: User | null;
  loading: boolean;
  role: RoleData | null;
  signIn: (email: string, pass: string) => Promise<boolean>;
  signOut: () => void;
  hasPermission: (permission: PermissionId) => boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<RoleData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { auth } = initializeFirebase();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        if (user.email === SUPER_ADMIN_EMAIL) {
          // This is the super admin, grant all permissions
          setUser(user);
          setRole({
            isAdministrator: true,
            canManageMangas: true,
            canManageCategories: true,
            canManageSliders: true,
            canManageUsers: true,
            canManageSettings: true,
          });
        } else {
          // For other users, fetch their role from Firestore
          const userRole = await getRole(user.uid);
          if (userRole) {
            setUser(user);
            setRole(userRole);
          } else {
            // If no role, treat as unauthorized for the admin panel
            setUser(null);
            setRole(null);
          }
        }
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  const signIn = async (email: string, pass: string): Promise<boolean> => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      // onAuthStateChanged will handle setting the user and role
      setLoading(false);
      return true;
    } catch (error) {
      console.error(error);
      setLoading(false);
      return false;
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
      setRole(null);
      router.push('/admin/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const hasPermission = useCallback((permission: PermissionId): boolean => {
    if (!role) return false;
    if (role.isAdministrator) return true;
    return role[permission] || false;
  }, [role]);

  return (
    <AdminAuthContext.Provider value={{ user, loading, role, signIn, signOut, hasPermission }}>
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
