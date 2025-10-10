import React from 'react';
import { Settings } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-center p-4">
      <Settings className="h-24 w-24 animate-spin-slow text-muted-foreground" />
      <h1 className="mt-8 text-4xl font-bold tracking-tight text-foreground">
        Under Maintenance
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Our website is currently undergoing scheduled maintenance.
      </p>
      <p className="text-muted-foreground">
        We&apos;ll be back soon. Thank you for your patience!
      </p>
    </div>
  );
}
