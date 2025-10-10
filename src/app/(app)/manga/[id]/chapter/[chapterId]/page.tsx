
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { getChapter, type Chapter, getChaptersForManga } from '@/lib/firebase/chapters';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Settings, ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ChapterReaderPage() {
  const params = useParams();
  const router = useRouter();
  const { id: mangaId, chapterId } = params;

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [allChapters, setAllChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUi, setShowUi] = useState(true);
  
  const uiTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollY = useRef(0);

  const hideUiWithDelay = useCallback(() => {
    if (uiTimeoutRef.current) {
      clearTimeout(uiTimeoutRef.current);
    }
    uiTimeoutRef.current = setTimeout(() => {
      setShowUi(false);
    }, 3000);
  }, []);
  
  const handleScroll = () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY.current) {
      // Scrolling Down
      setShowUi(false);
    } else {
      // Scrolling Up
      setShowUi(true);
    }
    lastScrollY.current = currentScrollY;
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleUi = () => {
    if (showUi) {
        setShowUi(false);
        if (uiTimeoutRef.current) clearTimeout(uiTimeoutRef.current);
    } else {
        setShowUi(true);
        hideUiWithDelay();
    }
  }

  useEffect(() => {
    if (!mangaId || !chapterId) return;

    const fetchChapterData = async () => {
      setLoading(true);
      try {
        const [chapterData, allChaptersData] = await Promise.all([
          getChapter(mangaId as string, chapterId as string),
          getChaptersForManga(mangaId as string)
        ]);

        if (!chapterData) {
          router.push('/not-found');
          return;
        }
        setChapter(chapterData);
        setAllChapters(allChaptersData);
      } catch (error) {
        console.error('Error fetching chapter:', error);
      } finally {
        setLoading(false);
        hideUiWithDelay();
      }
    };

    fetchChapterData();
    
    return () => {
        if (uiTimeoutRef.current) clearTimeout(uiTimeoutRef.current);
    }
  }, [mangaId, chapterId, router, hideUiWithDelay]);

  const getChapterNav = () => {
      if (allChapters.length === 0) {
          return { prevChapterId: null, nextChapterId: null };
      }
      const currentIndex = allChapters.findIndex(c => c.id === chapterId);
      return {
          prevChapterId: currentIndex > 0 ? allChapters[currentIndex - 1].id : null,
          nextChapterId: currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1].id : null,
      }
  }

  const { prevChapterId, nextChapterId } = getChapterNav();

  if (loading) {
    return (
      <div className="flex flex-col items-center py-8 bg-black">
        <div className="w-full max-w-2xl space-y-2">
            <Skeleton className="h-screen w-full" />
        </div>
      </div>
    );
  }

  if (!chapter) {
    return null;
  }

  return (
    <div className="bg-black min-h-screen -mx-8 -my-16" onClick={toggleUi}>
        <div 
          className={cn(
            "fixed inset-x-0 top-0 z-50 p-2 transition-opacity duration-300 ease-in-out",
            showUi ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
            <div className="max-w-4xl mx-auto flex items-center justify-between bg-black/50 backdrop-blur-md rounded-lg p-2 text-white">
                <Button variant="ghost" size="icon" onClick={() => router.push(`/manga/${mangaId}`)}>
                    <ChevronLeft />
                </Button>
                <div className="text-center">
                    <h1 className="text-lg font-semibold truncate">{chapter.name}</h1>
                </div>
                <Button variant="ghost" size="icon">
                    <Settings />
                </Button>
            </div>
        </div>

      <main className="flex flex-col items-center pt-16">
        {chapter.imageUrls.length > 0 ? (
          chapter.imageUrls.map((url, index) => (
            <div key={index} className="relative w-full max-w-4xl">
              <Image
                src={url}
                alt={`Page ${index + 1}`}
                width={800}
                height={1200}
                className="w-full h-auto"
                priority={index < 3}
                onLoadingComplete={hideUiWithDelay}
              />
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-100px)] text-white/50">
            <p>No pages found for this chapter.</p>
          </div>
        )}
      </main>

        <div 
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 p-2 transition-opacity duration-300 ease-in-out",
            showUi ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
            <div className="max-w-4xl mx-auto flex items-center justify-between bg-black/50 backdrop-blur-md rounded-lg p-2 text-white">
                <Button variant="ghost" size="icon" disabled={!prevChapterId} onClick={() => router.push(`/manga/${mangaId}/chapter/${prevChapterId}`)}>
                    <ArrowLeft />
                </Button>
                
                <span className="text-sm font-medium">Page 1 of {chapter.imageUrls.length}</span>

                <Button variant="ghost" size="icon" disabled={!nextChapterId} onClick={() => router.push(`/manga/${mangaId}/chapter/${nextChapterId}`)}>
                    <ArrowRight />
                </Button>
            </div>
        </div>
    </div>
  );
}
