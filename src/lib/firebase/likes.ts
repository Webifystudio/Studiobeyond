
'use client';

import { initializeFirebase } from '@/firebase';
import {
  doc,
  setDoc,
  deleteDoc,
  getDoc,
  collection,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';

const { firestore } = initializeFirebase();

export const addLike = async (mangaId: string, userId: string) => {
  try {
    const likeRef = doc(firestore, 'mangas', mangaId, 'likes', userId);
    await setDoc(likeRef, {
      userId,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error adding like: ', error);
    throw new Error('Failed to add like');
  }
};

export const removeLike = async (mangaId: string, userId: string) => {
  try {
    const likeRef = doc(firestore, 'mangas', mangaId, 'likes', userId);
    await deleteDoc(likeRef);
  } catch (error) {
    console.error('Error removing like: ', error);
    throw new Error('Failed to remove like');
  }
};

export const hasUserLikedManga = async (mangaId: string, userId: string): Promise<boolean> => {
  try {
    const likeRef = doc(firestore, 'mangas', mangaId, 'likes', userId);
    const docSnap = await getDoc(likeRef);
    return docSnap.exists();
  } catch (error) {
    console.error('Error checking if user liked manga: ', error);
    return false;
  }
};

export const getLikeCountForManga = async (mangaId: string): Promise<number> => {
  try {
    const likesCollection = collection(firestore, 'mangas', mangaId, 'likes');
    const querySnapshot = await getDocs(likesCollection);
    return querySnapshot.size;
  } catch (error) {
    console.error('Error getting like count: ', error);
    return 0;
  }
};
