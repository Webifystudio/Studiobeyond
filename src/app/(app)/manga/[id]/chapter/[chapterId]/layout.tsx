
'use client';
import Header from '@/components/header';

export default function ChapterLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-grow">{children}</main>
    </div>
  );
}
