
'use client';

import { initializeFirebase } from '@/firebase';
import {
  doc,
  setDoc,
  deleteDoc,
  getDoc,
  getDocs,
  collection,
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

export const getSubscribersForManga = async (mangaId: string): Promise<string[]> => {
    try {
        const subscribersCollection = collection(firestore, 'mangas', mangaId, 'subscriptions');
        const querySnapshot = await getDocs(subscribersCollection);
        return querySnapshot.docs.map(doc => doc.id);
    } catch (error) {
        console.error('Error getting subscribers for manga: ', error);
        return [];
    }
}
