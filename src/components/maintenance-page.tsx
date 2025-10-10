
import React from 'react';
import Image from 'next/image';

export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-center p-4">
      <Image
        src="https://i.ibb.co/99Hsr3vs/d0d3745b-f627-4feb-951a-76b9b10e2003-removalai-preview-1.png"
        alt="Maintenance"
        width={200}
        height={200}
        className="animate-spin-slow"
      />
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
