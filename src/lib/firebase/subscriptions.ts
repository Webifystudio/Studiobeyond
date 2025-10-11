
'use client';

import { initializeFirebase } from '@/firebase';
import {
  doc,
  setDoc,
  deleteDoc,
  getDoc,
  serverTimestamp,
} from 'firebase/firestore';

const { firestore } = initializeFirebase();

export const addSubscription = async (mangaId: string, userId: string) => {
  try {
    const subscriptionRef = doc(firestore, 'mangas', mangaId, 'subscriptions', userId);
    await setDoc(subscriptionRef, {
      userId,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error adding subscription: ', error);
    throw new Error('Failed to subscribe');
  }
};

export const removeSubscription = async (mangaId: string, userId: string) => {
  try {
    const subscriptionRef = doc(firestore, 'mangas', mangaId, 'subscriptions', userId);
    await deleteDoc(subscriptionRef);
  } catch (error) {
    console.error('Error removing subscription: ', error);
    throw new Error('Failed to unsubscribe');
  }
};

export const hasUserSubscribed = async (mangaId: string, userId: string): Promise<boolean> => {
  try {
    const subscriptionRef = doc(firestore, 'mangas', mangaId, 'subscriptions', userId);
    const docSnap = await getDoc(subscriptionRef);
    return docSnap.exists();
  } catch (error) {
    console.error('Error checking subscription status: ', error);
    return false;
  }
};
