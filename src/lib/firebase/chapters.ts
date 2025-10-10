
'use client';

import { initializeFirebase } from '@/firebase';
import {
  addDoc,
  collection,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  serverTimestamp,
  query,
  orderBy,
  Timestamp,
  arrayUnion,
} from 'firebase/firestore';

const { firestore } = initializeFirebase();

export interface ChapterData {
  name: string;
  imageUrls?: string[];
}

export interface Chapter extends ChapterData {
  id: string;
  createdAt: Timestamp;
  imageUrls: string[];
}

// Add a new chapter to a manga
export const addChapter = async (mangaId: string, chapterData: ChapterData): Promise<string> => {
  try {
    const chaptersCollection = collection(firestore, 'mangas', mangaId, 'chapters');
    const docRef = await addDoc(chaptersCollection, {
      ...chapterData,
      imageUrls: [],
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding chapter: ', error);
    throw new Error('Failed to add chapter');
  }
};

// Get all chapters for a specific manga, sorted by creation date
export const getChaptersForManga = async (mangaId: string): Promise<Chapter[]> => {
  try {
    const chaptersCollection = collection(firestore, 'mangas', mangaId, 'chapters');
    const q = query(chaptersCollection, orderBy('createdAt', 'desc')); // Sort by newest first
    const querySnapshot = await getDocs(q);
    const chapters = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Chapter));
    // Reverse the array to get oldest first for reading order on the frontend if needed,
    // but the primary query gets newest first. For the detail page, we'll sort them again.
    return chapters.sort((a, b) => a.createdAt.toMillis() - b.createdAt.toMillis());
  } catch (error) {
    console.error('Error getting chapters: ', error);
    throw new Error('Failed to get chapters');
  }
};


// Get a single chapter by ID
export const getChapter = async (mangaId: string, chapterId: string): Promise<Chapter | null> => {
    try {
        const docRef = doc(firestore, 'mangas', mangaId, 'chapters', chapterId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() } as Chapter;
        }
        return null;
    } catch (error) {
        console.error('Error getting chapter:', error);
        throw new Error('Failed to get chapter');
    }
}

// Add image URLs to a chapter
export const updateChapterImages = async (mangaId: string, chapterId: string, newImageUrls: string[]) => {
  try {
    const chapterRef = doc(firestore, 'mangas', mangaId, 'chapters', chapterId);
    await updateDoc(chapterRef, {
      imageUrls: arrayUnion(...newImageUrls),
    });
  } catch (error) {
    console.error('Error updating chapter images: ', error);
    throw new Error('Failed to update chapter images');
  }
};
