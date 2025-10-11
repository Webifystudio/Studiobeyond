
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { 
  getAuth, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut, 
  updateProfile,
  User 
} from 'firebase/auth';
import { initializeFirebase } from '@/firebase';
import { createUserProfile, getUserProfile, type UserProfile } from '@/lib/firebase/users';

interface AppUser extends User {
    displayName: string;
    photoURL: string | null;
}

interface UserAuthContextType {
  user: AppUser | null;
  loading: boolean;
  signIn: (email: string, pass: string) => Promise<void>;
  signUp: (email: string, pass: string, displayName: string) => Promise<void>;
  signOut: () => void;
}

const UserAuthContext = createContext<UserAuthContextType | undefined>(undefined);

export const UserAuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { auth } = initializeFirebase();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
          const profile = await getUserProfile(currentUser.uid);
          setUser({
              ...currentUser,
              displayName: profile?.displayName || currentUser.displayName || '',
              photoURL: profile?.photoURL || currentUser.photoURL || null
          } as AppUser);
      } else {
          setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  const signIn = async (email: string, pass: string) => {
    setLoading(true);
    await signInWithEmailAndPassword(auth, email, pass);
    // onAuthStateChanged will handle the rest
    setLoading(false);
  };

  const signUp = async (email: string, pass: string, displayName: string) => {
    setLoading(true);
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    const newUser = userCredential.user;
    
    if (newUser) {
      await updateProfile(newUser, { displayName });

      const profileData: UserProfile = {
        uid: newUser.uid,
        email: newUser.email,
        displayName: displayName,
        photoURL: newUser.photoURL
      };
      await createUserProfile(profileData);
    }
    // onAuthStateChanged will set the user state
    setLoading(false);
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
      router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <UserAuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </UserAuthContext.Provider>
  );
};

export const useUserAuth = () => {
  const context = useContext(UserAuthContext);
  if (context === undefined) {
    throw new Error('useUserAuth must be used within a UserAuthProvider');
  }
  return context;
};
