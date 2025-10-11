
'use client';

import { initializeFirebase } from '@/firebase';
import {
  addDoc,
  collection,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy,
  Timestamp,
  increment,
} from 'firebase/firestore';

const { firestore } = initializeFirebase();
const mangasCollection = collection(firestore, 'mangas');

export interface MangaData {
  title: string;
  description: string;
  author: string;
  language: string;
  coverImageUrl: string;
  categoryIds: string[];
  viewCount?: number;
  averageRating?: number;
  ratingCount?: number;
  horizontalReadingEnabled?: boolean;
}

export interface Manga extends MangaData {
  id: string;
  createdAt: Timestamp;
}

// Add a new manga
export const addManga = async (mangaData: Omit<MangaData, 'viewCount' | 'averageRating' | 'ratingCount' | 'horizontalReadingEnabled'>) => {
  try {
    const docRef = await addDoc(mangasCollection, {
      ...mangaData,
      viewCount: 0,
      averageRating: 0,
      ratingCount: 0,
      horizontalReadingEnabled: false,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding manga: ', error);
    throw new Error('Failed to add manga');
  }
};

// Increment manga view count
export const incrementMangaViewCount = async (mangaId: string) => {
  try {
    const docRef = doc(firestore, 'mangas', mangaId);
    await updateDoc(docRef, {
      viewCount: increment(1),
    });
  } catch (error) {
    console.error('Error incrementing view count:', error);
    // We don't throw an error here to prevent blocking UI for non-critical failures
  }
};

// Get all mangas, sorted by newest first
export const getMangas = async (): Promise<Manga[]> => {
  try {
    const q = query(mangasCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Manga));
  } catch (error) {
    console.error('Error getting mangas: ', error);
    throw new Error('Failed to get mangas');
  }
};

// Get a single manga by ID
export const getManga = async (id: string): Promise<Manga | null> => {
  try {
    const docRef = doc(firestore, 'mangas', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Manga;
    }
    return null;
  } catch (error) {
    console.error('Error getting manga:', error);
    throw new Error('Failed to get manga');
  }
};

// Update a manga
export const updateManga = async (id: string, data: Partial<MangaData>) => {
  try {
    const docRef = doc(firestore, 'mangas', id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating manga:', error);
    throw new Error('Failed to update manga');
  }
};

// Delete a manga
export const deleteManga = async (id: string) => {
  try {
    const docRef = doc(firestore, 'mangas', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting manga:', error);
    throw new Error('Failed to delete manga');
  }
};

    