
'use client';

import { initializeFirebase } from '@/firebase';
import {
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  serverTimestamp,
  runTransaction,
  Timestamp
} from 'firebase/firestore';

const { firestore } = initializeFirebase();

interface RatingData {
    userId: string;
    rating: number;
    createdAt: Timestamp;
}

// Add or update a user's rating for a manga
export const addOrUpdateRating = async (mangaId: string, userId: string, rating: number) => {
  const mangaRef = doc(firestore, 'mangas', mangaId);
  const ratingRef = doc(firestore, 'mangas', mangaId, 'ratings', userId);

  try {
    await runTransaction(firestore, async (transaction) => {
      const mangaDoc = await transaction.get(mangaRef);
      if (!mangaDoc.exists()) {
        throw "Manga does not exist!";
      }

      const userRatingDoc = await transaction.get(ratingRef);
      
      const oldRating = userRatingDoc.exists() ? userRatingDoc.data().rating : 0;
      const isNewRating = !userRatingDoc.exists();

      // Set the new rating for the user
      transaction.set(ratingRef, {
        userId,
        rating,
        createdAt: serverTimestamp()
      }, { merge: true });

      // Update the average rating on the manga document
      const currentAvgRating = mangaDoc.data().averageRating || 0;
      const currentRatingCount = mangaDoc.data().ratingCount || 0;
      
      let newRatingCount = currentRatingCount;
      if (isNewRating) {
        newRatingCount = currentRatingCount + 1;
      }
      
      const newSum = (currentAvgRating * currentRatingCount) - oldRating + rating;
      const newAverage = newRatingCount > 0 ? newSum / newRatingCount : 0;
      
      transaction.update(mangaRef, {
        averageRating: newAverage,
        ratingCount: newRatingCount
      });
    });
  } catch (error) {
    console.error('Error adding or updating rating: ', error);
    throw new Error('Failed to submit rating');
  }
};


// Get a user's rating for a specific manga
export const getUserRatingForManga = async (mangaId: string, userId: string): Promise<number | null> => {
  try {
    const ratingRef = doc(firestore, 'mangas', mangaId, 'ratings', userId);
    const docSnap = await getDoc(ratingRef);
    if (docSnap.exists()) {
      return docSnap.data().rating as number;
    }
    return null;
  } catch (error) {
    console.error('Error getting user rating: ', error);
    // Don't throw, just return null
    return null;
  }
};

// Get the average rating for a manga
export const getAverageRatingForManga = async (mangaId: string): Promise<{ average: number, count: number }> => {
    try {
        const mangaRef = doc(firestore, 'mangas', mangaId);
        const docSnap = await getDoc(mangaRef);
        if (docSnap.exists()) {
            const data = docSnap.data();
            return {
                average: data.averageRating || 0,
                count: data.ratingCount || 0
            };
        }
        return { average: 0, count: 0 };
    } catch (error) {
        console.error('Error getting average rating: ', error);
        return { average: 0, count: 0 };
    }
};
