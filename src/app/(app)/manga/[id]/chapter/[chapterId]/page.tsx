
'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { getChapter, type Chapter } from '@/lib/firebase/chapters';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

export default function ChapterReaderPage() {
  const params = useParams();
  const router = useRouter();
  const { id: mangaId, chapterId } = params;

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mangaId || !chapterId) return;

    const fetchChapter = async () => {
      setLoading(true);
      try {
        const chapterData = await getChapter(mangaId as string, chapterId as string);
        if (!chapterData) {
          router.push('/not-found');
          return;
        }
        setChapter(chapterData);
      } catch (error) {
        console.error('Error fetching chapter:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchChapter();
  }, [mangaId, chapterId, router]);

  if (loading) {
    return (
      <div className="flex flex-col items-center py-8">
        <div className="w-full max-w-2xl space-y-2">
            <Skeleton className="h-10 w-40 mb-4" />
            <Skeleton className="w-full aspect-[3/4]" />
            <Skeleton className="w-full aspect-[3/4]" />
        </div>
      </div>
    );
  }

  if (!chapter) {
    return null; 
  }

  return (
    <div className="bg-muted/40 min-h-screen -mx-8 -mb-8">
      <header className="sticky top-16 z-10 bg-background/80 backdrop-blur-md p-2 flex items-center justify-between shadow-sm">
        <Button variant="outline" size="sm" onClick={() => router.push(`/manga/${mangaId}`)}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Chapters
        </Button>
        <h1 className="text-lg font-semibold truncate">{chapter.name}</h1>
        {/* Placeholder for next/prev chapter navigation */}
        <div></div>
      </header>
      <main className="flex flex-col items-center pt-4">
        {chapter.imageUrls.length > 0 ? (
          chapter.imageUrls.map((url, index) => (
            <div key={index} className="relative w-full max-w-4xl mb-1">
              <Image
                src={url}
                alt={`Page ${index + 1}`}
                width={800}
                height={1200}
                className="w-full h-auto"
                priority={index < 3} // Prioritize loading the first few images
              />
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-100px)]">
            <p className="text-muted-foreground">No pages have been uploaded for this chapter yet.</p>
          </div>
        )}
      </main>
    </div>
  );
}
