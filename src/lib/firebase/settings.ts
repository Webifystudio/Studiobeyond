'use client';

import { initializeFirebase } from '@/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const { firestore } = initializeFirebase();

const apiKeyCollectionPath = 'config/apiKeys';

// Function to save an API key for a specific service
export const saveApiKey = async (service: string, key: string) => {
  try {
    const docRef = doc(firestore, apiKeyCollectionPath, service);
    await setDoc(docRef, { key });
  } catch (error) {
    console.error(`Error saving API key for ${service}:`, error);
    throw new Error('Failed to save API key');
  }
};

// Function to get an API key for a specific service
export const getApiKey = async (service: string): Promise<string | null> => {
  try {
    const docRef = doc(firestore, apiKeyCollectionPath, service);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data().key as string;
    }
    return null;
  } catch (error) {
    console.error(`Error getting API key for ${service}:`, error);
    throw new Error('Failed to get API key');
  }
};
