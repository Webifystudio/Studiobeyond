'use client';

import { initializeFirebase } from '@/firebase';
import { doc, getDoc, setDoc, getFirestore } from 'firebase/firestore';

const { firestore } = initializeFirebase();

const apiKeyDocPath = 'config/apiKeys';

// Function to save an API key for a specific service
export const saveApiKey = async (service: string, key: string) => {
  try {
    const docRef = doc(firestore, apiKeyDocPath);
    await setDoc(docRef, { [service]: key }, { merge: true });
  } catch (error) {
    console.error(`Error saving API key for ${service}:`, error);
    throw new Error('Failed to save API key');
  }
};

// Function to get an API key for a specific service
export const getApiKey = async (service: string): Promise<string | null> => {
  try {
    const docRef = doc(firestore, apiKeyDocPath);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      return data[service] || null;
    }
    return null;
  } catch (error) {
    console.error(`Error getting API key for ${service}:`, error);
    throw new Error('Failed to get API key');
  }
};