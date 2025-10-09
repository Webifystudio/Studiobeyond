
'use client';

import { useState } from 'react';
import { useAdminAuth } from '@/context/admin-auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminDashboardPage() {
  const { user, signOut } = useAdminAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
    } catch (error) {
      console.error('Failed to sign out', error);
      // Optionally show an error to the user
      setIsSigningOut(false);
    }
    // No need to set isSigningOut to false on success, as the user will be redirected.
  };

  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Admin Dashboard</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>Welcome, {user?.email}!</p>
          <p>This is the protected admin dashboard.</p>
          <Button onClick={handleSignOut} loading={isSigningOut}>Sign Out</Button>
        </CardContent>
      </Card>
    </div>
  );
}
