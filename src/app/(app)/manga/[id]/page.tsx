
'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getManga, type Manga } from '@/lib/firebase/mangas';
import { getChaptersForManga, type Chapter } from '@/lib/firebase/chapters';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, ChevronLeft, Star, Eye, ThumbsUp, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getCategories, type Category } from '@/lib/firebase/categories';

export default function MangaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const mangaId = params.id as string;

  const [manga, setManga] = useState<Manga | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mangaId) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const [mangaData, chaptersData, categoriesData] = await Promise.all([
          getManga(mangaId),
          getChaptersForManga(mangaId),
          getCategories(),
        ]);

        if (!mangaData) {
          router.push('/not-found');
          return;
        }

        setManga(mangaData);
        setChapters(chaptersData);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching manga details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [mangaId, router]);
  
  const getCategoryNames = (categoryIds: string[]) => {
    return categoryIds.map(id => categories.find(cat => cat.id === id)?.name).filter(Boolean);
  };

  if (loading) {
    return (
      <div className="w-full">
        <Skeleton className="h-[50vh] w-full" />
        <div className="container mx-auto px-4 py-8">
            <Skeleton className="h-8 w-1/4 mb-4" />
            <div className="space-y-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        </div>
      </div>
    );
  }

  if (!manga) {
    return null;
  }

  const categoryNames = getCategoryNames(manga.categoryIds);

  return (
    <div>
        <div className="relative w-full h-[60vh] md:h-[50vh] text-white -mt-8 -mx-8">
            <Image
                src={manga.coverImageUrl}
                alt={`Background for ${manga.title}`}
                fill
                className="object-cover blur-lg opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
            <div className="relative container mx-auto px-4 h-full flex items-end pb-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full">
                    <div className="col-span-1 md:col-span-3 -mb-16 md:-mb-24">
                        <Image
                            src={manga.coverImageUrl}
                            alt={manga.title}
                            width={400}
                            height={600}
                            className="rounded-lg object-cover w-full shadow-2xl aspect-[2/3]"
                        />
                    </div>
                    <div className="col-span-1 md:col-span-9 flex flex-col justify-end space-y-3">
                         <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white !leading-tight" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.7)'}}>
                            {manga.title}
                        </h1>
                         {categoryNames.length > 0 && (
                            <div className="flex items-center gap-2 text-sm">
                                <span className="font-semibold">Category |</span>
                                <span className="text-foreground/80">{categoryNames.join(' + ')}</span>
                            </div>
                         )}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                             <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400" />
                                <span>4.9</span>
                            </div>
                             <div className="flex items-center gap-1">
                                <Eye className="w-4 h-4" />
                                <span>5.2M</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <ThumbsUp className="w-4 h-4" />
                                <span>3.1M</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Download className="w-4 h-4" />
                                <span>1.5M</span>
                            </div>
                        </div>
                         <p className="text-foreground/80 leading-relaxed line-clamp-3 md:line-clamp-2 max-w-3xl pt-2">
                            {manga.description}
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <div className="container mx-auto px-4 py-8">
             <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="col-span-1 md:col-span-3">
                    {/* This is a spacer to align with the content below the cover image */}
                </div>
                 <div className="col-span-1 md:col-span-9">
                    {chapters.length > 0 && (
                        <Link href={`/manga/${manga.id}/chapter/${chapters[chapters.length - 1].id}`}>
                            <Button size="lg" className="mb-8">
                            <BookOpen className="mr-2 h-5 w-5" />
                            Start Reading
                            </Button>
                        </Link>
                    )}

                    <h2 className="text-2xl font-bold mb-4">Chapters</h2>
                    <Card>
                    <CardContent className="p-2 md:p-4 space-y-2">
                        {chapters.length > 0 ? (
                        chapters.map((chapter) => (
                            <Link
                            key={chapter.id}
                            href={`/manga/${manga.id}/chapter/${chapter.id}`}
                            passHref
                            >
                            <div className="block p-3 md:p-4 rounded-md hover:bg-muted transition-colors cursor-pointer">
                                <p className="font-medium">{chapter.name}</p>
                                <p className="text-sm text-muted-foreground">{chapter.imageUrls.length} pages</p>
                            </div>
                            </Link>
                        ))
                        ) : (
                        <div className="text-center py-10 text-muted-foreground">
                            No chapters have been released yet.
                        </div>
                        )}
                    </CardContent>
                    </Card>
                </div>
             </div>
        </div>
    </div>
  );
}
