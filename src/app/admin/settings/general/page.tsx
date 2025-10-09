'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function GeneralSettingsPage() {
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
