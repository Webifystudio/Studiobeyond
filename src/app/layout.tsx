
'use client';

import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { WatchlistProvider } from '@/context/watchlist-context';
import { AdminAuthProvider } from '@/context/admin-auth-context';
import { UserAuthProvider } from '@/context/auth-context';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import './globals.css';
import { Poppins } from 'next/font/google';
import { cn } from '@/lib/utils';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});

// Metadata can still be defined in a client component layout
export const metadata: Metadata = {
  title: 'Studio Beyond - Read Malayalam Manga and More',
  description: 'Your ultimate destination for reading manga, including a vast collection of Malayalam titles. Created by Studio Beyond.',
  keywords: ['manga', 'read manga', 'malayalam manga', 'Studio Beyond', 'manga online', 'manhwa', 'manhua'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn('font-body antialiased', poppins.variable)}>
        <ThemeProvider defaultTheme="dark" storageKey="vivid-theme">
          <FirebaseClientProvider>
            <AdminAuthProvider>
              <UserAuthProvider>
                <WatchlistProvider>
                  {children}
                  <Toaster />
                </WatchlistProvider>
              </UserAuthProvider>
            </AdminAuthProvider>
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
