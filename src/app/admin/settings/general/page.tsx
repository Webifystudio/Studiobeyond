
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useAdminAuth } from '@/context/admin-auth-context';
import { useRouter } from 'next/navigation';

export default function GeneralSettingsPage() {
  const { hasPermission } = useAdminAuth();
  const router = useRouter();

  if (!hasPermission('canManageSettings')) {
    router.replace('/admin');
    return null;
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>General Settings</CardTitle>
        <CardDescription>General application settings will be available here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">This section is under construction.</p>
      </CardContent>
    </Card>
  );
}
