
'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAdminAuth } from '@/context/admin-auth-context';
import AdminLayout from '@/components/admin/admin-layout';
import { Skeleton } from '@/components/ui/skeleton';
import { useIsMobile } from '@/hooks/use-mobile';
import { Smartphone, Monitor } from 'lucide-react';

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
        <div className="flex items-center gap-4">
          <Smartphone className="h-10 w-10 text-destructive" />
          <Monitor className="h-12 w-12 text-primary" />
        </div>
        <h1 className="mt-4 text-2xl font-bold">Admin Panel Not Optimized For Mobile</h1>
        <p className="mt-2 text-muted-foreground">
          Please log in from a desktop computer for the best experience.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="space-y-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    );
  }

  if (!user && pathname === '/admin/login') {
    return <>{children}</>;
  }
  
  if (user) {
     return <AdminLayout>{children}</AdminLayout>;
  }

  return null;
}
