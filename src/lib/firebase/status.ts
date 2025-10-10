
import { initializeFirebase } from '@/firebase';
import { doc, getDoc, setDoc, Timestamp } from 'firebase/firestore';

const { firestore } = initializeFirebase();
const statusDocPath = 'config/maintenance';

export interface MaintenanceStatus {
  isEnabled: boolean;
  scheduledAt: Timestamp | null;
}

export const saveMaintenanceStatus = async (status: Partial<MaintenanceStatus>) => {
  try {
    const docRef = doc(firestore, statusDocPath);
    await setDoc(docRef, status, { merge: true });
  } catch (error) {
    console.error('Error saving maintenance status:', error);
    throw new Error('Failed to save maintenance status');
  }
};

export const getMaintenanceStatus = async (): Promise<MaintenanceStatus | null> => {
  try {
    const docRef = doc(firestore, statusDocPath);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as MaintenanceStatus;
    }
    return null;
  } catch (error) {
    console.error('Error getting maintenance status:', error);
    // Return a default "not in maintenance" status on error to prevent site lockout
    return { isEnabled: false, scheduledAt: null };
  }
};
