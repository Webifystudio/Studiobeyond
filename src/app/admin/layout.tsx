
'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAdminAuth } from '@/context/admin-auth-context';
import AdminLayout from '@/components/admin/admin-layout';
import { Skeleton } from '@/components/ui/skeleton';
import { useIsMobile } from '@/hooks/use-mobile';
import Image from 'next/image';

export default function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAdminAuth();
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!loading) {
      if (!user && pathname !== '/admin/login') {
        router.push('/admin/login');
      } else if (user && pathname === '/admin/login') {
        router.push('/admin');
      }
    }
  }, [user, loading, router, pathname]);

  if (isMobile) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-4 text-center">
        <Image
          src="https://iili.io/KwRAeNp.png"
          alt="Desktop and Mobile icon"
          width={150}
          height={150}
          className="object-contain"
        />
        <h1 className="mt-4 text-2xl font-bold">Admin Panel Not Optimized For Mobile</h1>
        <p className="mt-2 text-muted-foreground">
          Please log in from a desktop computer for the best experience.
        </p>
      </div>
    );
  }

  if (loading && pathname !== '/admin/login') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="space-y-4 p-4">
           <div className='flex justify-center'>
            <Skeleton className="h-12 w-12 rounded-full" />
           </div>
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    );
  }

  if (!user && pathname !== '/admin/login') {
    return null; // Don't render anything while redirecting
  }
  
  if (user || pathname === '/admin/login') {
     return <AdminLayout>{children}</AdminLayout>;
  }

  return null;
}
