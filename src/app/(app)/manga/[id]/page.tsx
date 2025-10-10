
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
    if (!categoryIds || !categories) return [];
    return categoryIds.map(id => categories.find(cat => cat.id === id)?.name).filter(Boolean) as string[];
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 lg:col-span-3">
             <Skeleton className="aspect-[2/3] w-full rounded-lg" />
          </div>
          <div className="md:col-span-8 lg:col-span-9 space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-4 w-1/4" />
            <div className="flex gap-4">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-48" />
          </div>
        </div>
         <div className="mt-12">
            <Skeleton className="h-8 w-1/3 mb-4" />
            <div className="space-y-2">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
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
    <div className="w-full">
        {/* Hero Section */}
        <div className="relative w-full text-white pt-12 pb-12 md:pt-24 md:pb-16 -mt-8">
            <div className="absolute inset-0 overflow-hidden">
                <Image
                    src={manga.coverImageUrl}
                    alt={`Background for ${manga.title}`}
                    fill
                    className="object-cover blur-2xl scale-110"
                />
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            </div>
            
            <div className="relative container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                    {/* Left: Cover Image */}
                    <div className="md:col-span-4 lg:col-span-3 flex justify-center">
                        <Image
                            src={manga.coverImageUrl}
                            alt={manga.title}
                            width={300}
                            height={450}
                            className="rounded-lg object-cover shadow-2xl aspect-[2/3]"
                        />
                    </div>

                    {/* Right: Manga Details */}
                    <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-center space-y-4 text-center md:text-left">
                        <p className="text-sm font-semibold text-primary">{manga.author}</p>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white !leading-tight">
                            {manga.title}
                        </h1>
                        
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-foreground/80">
                             <div className="flex items-center gap-1.5" title="Rating">
                                <Star className="w-4 h-4 text-yellow-400" />
                                <span>4.9</span>
                            </div>
                             <div className="flex items-center gap-1.5" title="Views">
                                <Eye className="w-4 h-4" />
                                <span>5.2M</span>
                            </div>
                            <div className="flex items-center gap-1.5" title="Likes">
                                <ThumbsUp className="w-4 h-4" />
                                <span>3.1M</span>
                            </div>
                            <div className="flex items-center gap-1.5" title="Downloads">
                                <Download className="w-4 h-4" />
                                <span>1.5M</span>
                            </div>
                        </div>

                         {categoryNames.length > 0 && (
                            <div className="flex items-center justify-center md:justify-start gap-2 pt-2">
                                {categoryNames.map(name => (
                                    <Badge key={name} variant="outline" className="border-white/20 text-white/80">{name}</Badge>
                                ))}
                            </div>
                         )}
                        
                         <p className="text-foreground/70 leading-relaxed max-w-3xl pt-2 text-sm md:text-base">
                            {manga.description}
                        </p>

                         <div className="pt-4 flex items-center justify-center md:justify-start gap-4">
                            {chapters.length > 0 && (
                                <Link href={`/manga/${manga.id}/chapter/${chapters[0].id}`}>
                                    <Button size="lg">
                                        <BookOpen className="mr-2 h-5 w-5" />
                                        Read First Chapter
                                    </Button>
                                </Link>
                            )}
                         </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Chapters Section */}
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-4">Chapters</h2>
            <Card>
            <CardContent className="p-2 md:p-4">
                {chapters.length > 0 ? (
                <div className="divide-y divide-border">
                {chapters.map((chapter) => (
                    <Link
                    key={chapter.id}
                    href={`/manga/${manga.id}/chapter/${chapter.id}`}
                    passHref
                    >
                    <div className="block p-3 md:p-4 hover:bg-muted transition-colors cursor-pointer rounded-md">
                        <p className="font-medium">{chapter.name}</p>
                        <p className="text-sm text-muted-foreground">{chapter.imageUrls.length} pages</p>
                    </div>
                    </Link>
                ))}
                </div>
                ) : (
                <div className="text-center py-10 text-muted-foreground">
                    No chapters have been released yet.
                </div>
                )}
            </CardContent>
            </Card>
        </div>
    </div>
  );
}

    