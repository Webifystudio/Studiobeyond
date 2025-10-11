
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
  limit,
  QueryOrderByConstraint,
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

// Get all mangas
export const getMangas = async (options?: {
    orderBy?: 'createdAt' | 'viewCount', 
    order?: 'asc' | 'desc',
    limit?: number 
}): Promise<Manga[]> => {
  try {
    const constraints = [];
    if (options?.orderBy) {
        constraints.push(orderBy(options.orderBy, options.order || 'desc'));
    } else {
        constraints.push(orderBy('createdAt', 'desc'));
    }

    if (options?.limit) {
        constraints.push(limit(options.limit));
    }

    const q = query(mangasCollection, ...constraints);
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
