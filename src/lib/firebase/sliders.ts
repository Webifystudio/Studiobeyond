'use client';

import { initializeFirebase } from '@/firebase';
import {
  addDoc,
  collection,
  getDocs,
  serverTimestamp,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore';

const { firestore } = initializeFirebase();
const slidersCollection = collection(firestore, 'sliders');

export interface SliderData {
  title: string;
  description: string;
  redirectUrl: string;
  imageUrl: string;
}

export interface Slider extends SliderData {
  id: string;
  createdAt: Timestamp;
}

// Function to add a new slider to Firestore
export const addSlider = async (sliderData: SliderData) => {
  try {
    const docRef = await addDoc(slidersCollection, {
      ...sliderData,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding document: ', error);
    throw new Error('Failed to add slider');
  }
};

// Function to get all sliders from Firestore
export const getSliders = async (): Promise<Slider[]> => {
  try {
    const q = query(slidersCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Slider));
  } catch (error) {
    console.error('Error getting documents: ', error);
    throw new Error('Failed to get sliders');
  }
};
