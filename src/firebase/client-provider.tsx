
'use client';

import React, { ReactNode } from 'react';
import { initializeFirebase, FirebaseProvider } from '@/firebase';

export const FirebaseClientProvider = ({ children }: { children: ReactNode }) => {
  const firebase = initializeFirebase();

  return <FirebaseProvider value={firebase}>{children}</FirebaseProvider>;
};
