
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
} from 'firebase/firestore';

const { firestore } = initializeFirebase();
const categoriesCollection = collection(firestore, 'categories');

export interface CategoryData {
  name: string;
  imageUrl: string;
}

export interface Category extends CategoryData {
  id: string;
  createdAt: Timestamp;
}

// Add a new category
export const addCategory = async (categoryData: CategoryData) => {
  try {
    const docRef = await addDoc(categoriesCollection, {
      ...categoryData,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding category: ', error);
    throw new Error('Failed to add category');
  }
};

// Get all categories
export const getCategories = async (): Promise<Category[]> => {
  try {
    const q = query(categoriesCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    } as Category));
  } catch (error) {
    console.error('Error getting categories: ', error);
    throw new Error('Failed to get categories');
  }
};

// Get a single category by ID
export const getCategory = async (id: string): Promise<Category | null> => {
    try {
      const docRef = doc(firestore, 'categories', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Category;
      }
      return null;
    } catch (error) {
      console.error('Error getting category:', error);
      throw new Error('Failed to get category');
    }
  };
  
  // Update a category
  export const updateCategory = async (id: string, data: Partial<CategoryData>) => {
    try {
      const docRef = doc(firestore, 'categories', id);
      await updateDoc(docRef, {
          ...data,
          updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating category:', error);
      throw new Error('Failed to update category');
    }
  };
  
  // Delete a category
  export const deleteCategory = async (id: string) => {
    try {
      const docRef = doc(firestore, 'categories', id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting category:', error);
      throw new Error('Failed to delete category');
    }
  };
