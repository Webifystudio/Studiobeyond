
'use client';

import { useAdminAuth } from '@/context/admin-auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminDashboardPage() {
  const { user, signOut } = useAdminAuth();

  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Admin Dashboard</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>Welcome, {user?.email}!</p>
          <p>This is the protected admin dashboard.</p>
          <Button onClick={signOut}>Sign Out</Button>
        </CardContent>
      </Card>
    </div>
  );
}
