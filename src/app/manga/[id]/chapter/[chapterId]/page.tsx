
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { getChapter, type Chapter, getChaptersForManga } from '@/lib/firebase/chapters';
import { getManga, type Manga } from '@/lib/firebase/mangas';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Settings, ArrowLeft, ArrowRight, Book, RefreshCw } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuPortal,
} from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';
import { addMangaToHistory } from '@/lib/utils';

type ReadingMode = 'vertical' | 'horizontal';

export default function ChapterReaderPage() {
  const params = useParams();
  const router = useRouter();
  const { id: mangaId, chapterId } = params;

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [manga, setManga] = useState<Manga | null>(null);
  const [allChapters, setAllChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUi, setShowUi] = useState(true);
  
  const [readingMode, setReadingMode] = useState<ReadingMode>('vertical');
  const [currentPage, setCurrentPage] = useState(1);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  const uiTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (mangaId) {
        addMangaToHistory(mangaId as string, 'continueReading', 3);
        addMangaToHistory(mangaId as string, 'recentlyRead', 10);
    }
  }, [mangaId]);


  const hideUiWithDelay = useCallback(() => {
    if (uiTimeoutRef.current) {
      clearTimeout(uiTimeoutRef.current);
    }
    uiTimeoutRef.current = setTimeout(() => {
      setShowUi(false);
    }, 3000);
  }, []);
  
  const handleScroll = () => {
    if (readingMode !== 'vertical') return;
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY.current) {
      setShowUi(false);
    } else {
      setShowUi(true);
    }
    lastScrollY.current = currentScrollY;
  };

  useEffect(() => {
    if (readingMode === 'vertical') {
      window.addEventListener('scroll', handleScroll);
    } else {
      window.removeEventListener('scroll', handleScroll);
    }
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [readingMode]);

  const toggleUi = () => {
    setShowUi(prev => !prev);
    if (!showUi) {
        hideUiWithDelay();
    } else {
        if (uiTimeoutRef.current) clearTimeout(uiTimeoutRef.current);
    }
  }

  useEffect(() => {
    if (!mangaId || !chapterId) return;

    const fetchChapterData = async () => {
      setLoading(true);
      try {
        const [chapterData, allChaptersData, mangaData] = await Promise.all([
          getChapter(mangaId as string, chapterId as string),
          getChaptersForManga(mangaId as string),
          getManga(mangaId as string),
        ]);

        if (!chapterData || !mangaData) {
          router.push('/not-found');
          return;
        }
        setChapter(chapterData);
        setAllChapters(allChaptersData);
        setManga(mangaData);
      } catch (error) {
        console.error('Error fetching chapter data:', error);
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
  
  useEffect(() => {
    if (!carouselApi) return;
    
    const onSelect = () => {
      setCurrentPage(carouselApi.selectedScrollSnap() + 1);
    }

    carouselApi.on("select", onSelect);
    return () => {
      carouselApi.off("select", onSelect);
    };
  }, [carouselApi]);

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

  const handleModeChange = () => {
    setReadingMode(prev => prev === 'vertical' ? 'horizontal' : 'vertical');
  }

  const navigateChapter = (chapterId: string | null) => {
    if (!chapterId) return;
    router.push(`/manga/${mangaId}/chapter/${chapterId}`);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-black">
        <Skeleton className="h-full w-full" />
      </div>
    );
  }

  if (!chapter) {
    return null;
  }

  return (
    <div className="bg-black min-h-screen text-white" onClick={toggleUi}>
        <div 
          className={cn(
            "fixed inset-x-0 top-0 z-50 p-2 transition-opacity duration-300 ease-in-out",
            showUi ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
            <div className="max-w-4xl mx-auto flex items-center justify-between bg-black/50 backdrop-blur-md rounded-lg p-2">
                <Button variant="ghost" size="icon" onClick={() => router.push(`/manga/${mangaId}`)}>
                    <ChevronLeft />
                </Button>
                <div className="text-center">
                    <h1 className="text-lg font-semibold truncate">{chapter.name}</h1>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <Settings />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuContent>
                        <TooltipProvider>
                           <Tooltip>
                            <TooltipTrigger asChild>
                              <div className='w-full'>
                                <DropdownMenuItem 
                                  onClick={handleModeChange}
                                  disabled={!manga?.horizontalReadingEnabled}
                                >
                                  <RefreshCw className="mr-2 h-4 w-4" />
                                  <span>Switch to {readingMode === 'vertical' ? 'Horizontal' : 'Vertical'}</span>
                                </DropdownMenuItem>
                              </div>
                            </TooltipTrigger>
                             {!manga?.horizontalReadingEnabled && (
                                <TooltipContent>
                                    <p>Horizontal reading is not allowed for this manga.</p>
                                </TooltipContent>
                             )}
                           </Tooltip>
                        </TooltipProvider>
                      </DropdownMenuContent>
                    </DropdownMenuPortal>
                </DropdownMenu>
            </div>
        </div>

      <main>
        {readingMode === 'vertical' ? (
           <div className="flex flex-col items-center pt-16">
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
                    <Book className="h-16 w-16" />
                    <p className="mt-4">No pages found for this chapter.</p>
                </div>
            )}
           </div>
        ) : (
            <Carousel setApi={setCarouselApi} className="w-full h-screen">
                <CarouselContent className='h-screen'>
                    {chapter.imageUrls.map((url, index) => (
                    <CarouselItem key={index}>
                        <div className="relative w-full h-full flex items-center justify-center">
                            <Image
                                src={url}
                                alt={`Page ${index + 1}`}
                                fill
                                className="object-contain"
                                priority={index < 2}
                            />
                        </div>
                    </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        )}
      </main>

        <div 
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 p-2 transition-opacity duration-300 ease-in-out",
            showUi ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
        >
            <div className="max-w-4xl mx-auto flex items-center justify-between bg-black/50 backdrop-blur-md rounded-lg p-2 text-white">
                <Button variant="ghost" size="icon" disabled={!prevChapterId} onClick={() => navigateChapter(prevChapterId)}>
                    <ArrowLeft />
                </Button>
                
                <span className="text-sm font-medium">Page {currentPage} of {chapter.imageUrls.length}</span>

                <Button variant="ghost" size="icon" disabled={!nextChapterId} onClick={() => navigateChapter(nextChapterId)}>
                    <ArrowRight />
                </Button>
            </div>
        </div>
    </div>
  );
}
