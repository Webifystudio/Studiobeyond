
'use client';

import { initializeFirebase } from '@/firebase';
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';

const { firestore } = initializeFirebase();

export interface CommentData {
  userId: string;
  text: string;
  displayName: string;
  photoURL: string | null;
}

export interface Comment extends CommentData {
  id: string;
  createdAt: Timestamp;
}

// Add a new comment to a manga
export const addComment = async (mangaId: string, commentData: CommentData): Promise<string> => {
  try {
    const commentsCollection = collection(firestore, 'mangas', mangaId, 'comments');
    const docRef = await addDoc(commentsCollection, {
      ...commentData,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding comment: ', error);
    throw new Error('Failed to add comment');
  }
};

// Get all comments for a specific manga
export const getCommentsForManga = async (mangaId: string): Promise<Comment[]> => {
  try {
    const commentsCollection = collection(firestore, 'mangas', mangaId, 'comments');
    const q = query(commentsCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Comment));
  } catch (error) {
    console.error('Error getting comments: ', error);
    throw new Error('Failed to get comments');
  }
};
