
'use client';

import { initializeFirebase } from '@/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

const { firestore } = initializeFirebase();

const socialLinksDocPath = 'config/socials';

export interface SocialLinks {
  youtube?: string;
  instagram?: string;
  discord?: string;
  linkedin?: string;
}

export const saveSocialLinks = async (links: SocialLinks): Promise<void> => {
  try {
    const docRef = doc(firestore, socialLinksDocPath);
    await setDoc(docRef, { ...links, updatedAt: serverTimestamp() }, { merge: true });
  } catch (error) {
    console.error('Error saving social links:', error);
    throw new Error('Failed to save social links');
  }
};

export const getSocialLinks = async (): Promise<SocialLinks | null> => {
  try {
    const docRef = doc(firestore, socialLinksDocPath);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as SocialLinks;
    }
    return null;
  } catch (error) {
    console.error('Error getting social links:', error);
    return null;
  }
};
