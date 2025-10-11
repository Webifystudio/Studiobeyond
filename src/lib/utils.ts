
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getInitials = (name: string) => {
    if (!name) return 'U';
    const names = name.split(' ');
    let initials = names[0].substring(0, 1).toUpperCase();
    if (names.length > 1) {
        initials += names[names.length - 1].substring(0, 1).toUpperCase();
    }
    return initials;
};

/**
 * Adds a manga ID to a specified history list in localStorage, ensuring no duplicates and maintaining a max size.
 * @param mangaId The ID of the manga to add.
 * @param listKey The key for the localStorage item (e.g., 'continueReading', 'recentlyRead').
 * @param maxSize The maximum number of items to store in the list.
 */
export const addMangaToHistory = (mangaId: string, listKey: 'continueReading' | 'recentlyRead', maxSize: number) => {
  if (typeof window === 'undefined') return;

  try {
    const storedIdsJson = localStorage.getItem(listKey);
    let storedIds: string[] = storedIdsJson ? JSON.parse(storedIdsJson) : [];

    // Remove the id if it already exists to move it to the front
    storedIds = storedIds.filter(id => id !== mangaId);

    // Add the new id to the beginning of the array
    storedIds.unshift(mangaId);

    // Trim the array to the max size
    if (storedIds.length > maxSize) {
      storedIds = storedIds.slice(0, maxSize);
    }

    localStorage.setItem(listKey, JSON.stringify(storedIds));
  } catch (error) {
    console.error(`Failed to update ${listKey} in localStorage`, error);
  }
};
