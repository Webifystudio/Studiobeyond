
'use client';

import { initializeFirebase } from '@/firebase';
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  collection,
  query,
  where,
  getDocs,
  Timestamp,
} from 'firebase/firestore';
import type { UserProfile } from './users';

const { firestore } = initializeFirebase();

export interface Role {
    id: string;
    userId: string;
    isAdministrator: boolean;
    canManageMangas: boolean;
    canManageCategories: boolean;
    canManageSliders: boolean;
    canManageUsers: boolean;
    canManageSettings: boolean;
    createdAt: Timestamp;
    updatedAt?: Timestamp;
    userProfile?: Partial<UserProfile>;
}

export const PERMISSIONS = [
    { id: 'canManageMangas', label: 'Manage Mangas (Add, Edit, Delete)' },
    { id: 'canManageCategories', label: 'Manage Categories' },
    { id: 'canManageSliders', label: 'Manage Sliders' },
    { id: 'canManageUsers', label: 'Manage Users & Roles' },
    { id: 'canManageSettings', label: 'Manage Site Settings' },
] as const;

export type PermissionId = typeof PERMISSIONS[number]['id'];

export type RoleData = {
    isAdministrator: boolean;
} & {
    [key in PermissionId]: boolean;
}


export const getRole = async (userId: string): Promise<RoleData | null> => {
    try {
        const docRef = doc(firestore, 'roles', userId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data() as RoleData;
        }
        return null;
    } catch (error) {
        console.error('Error getting role:', error);
        return null; // Return null on error to indicate no special permissions
    }
}

export const saveRole = async (userId: string, roleData: RoleData) => {
    try {
        const docRef = doc(firestore, 'roles', userId);
        const currentDoc = await getDoc(docRef);

        if (currentDoc.exists()) {
             await setDoc(docRef, { ...roleData, updatedAt: serverTimestamp() }, { merge: true });
        } else {
             await setDoc(docRef, { ...roleData, createdAt: serverTimestamp() });
        }
    } catch (error) {
        console.error('Error saving role:', error);
        throw new Error('Failed to save role');
    }
};

export const findUserByEmail = async (email: string): Promise<UserProfile | null> => {
    try {
        const usersRef = collection(firestore, 'users');
        const q = query(usersRef, where('email', '==', email));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const userDoc = querySnapshot.docs[0];
            return { uid: userDoc.id, ...userDoc.data() } as UserProfile;
        }
        return null;
    } catch (error) {
        console.error('Error finding user by email:', error);
        throw new Error('Could not search for user.');
    }
}

export const getAllRoles = async (): Promise<Role[]> => {
    try {
        const rolesCollection = collection(firestore, 'roles');
        const q = query(rolesCollection, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);

        const roles = await Promise.all(
            querySnapshot.docs.map(async (doc) => {
                const roleData = doc.data() as Omit<Role, 'id' | 'userId'>;
                const userDoc = await getDoc(doc(firestore, 'users', doc.id));
                const userProfile = userDoc.exists() ? userDoc.data() as UserProfile : undefined;
                return {
                    id: doc.id,
                    userId: doc.id,
                    ...roleData,
                    userProfile: {
                        displayName: userProfile?.displayName,
                        email: userProfile?.email,
                        photoURL: userProfile?.photoURL,
                    },
                };
            })
        );
        return roles;

    } catch (error) {
        console.error('Error getting all roles:', error);
        throw new Error('Failed to fetch roles.');
    }
};
