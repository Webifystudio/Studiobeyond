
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
import { BookOpen, ChevronLeft } from 'lucide-react';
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
        // Optionally, show a toast notification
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
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-8 w-24 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <Skeleton className="aspect-[2/3] w-full rounded-lg" />
          </div>
          <div className="col-span-1 md:col-span-3 space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <div className="flex gap-2">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-12 w-32" />
          </div>
        </div>
        <div className="mt-8">
            <Skeleton className="h-8 w-1/4 mb-4" />
            <div className="space-y-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        </div>
      </div>
    );
  }

  if (!manga) {
    return null; // Or a more specific "Manga not found" component
  }

  return (
    <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
            <ChevronLeft className="mr-2 h-4 w-4"/>
            Back
        </Button>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1">
          <Image
            src={manga.coverImageUrl}
            alt={manga.title}
            width={400}
            height={600}
            className="rounded-lg object-cover w-full shadow-lg"
          />
        </div>
        <div className="col-span-1 md:col-span-3">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">{manga.title}</h1>
          <p className="text-lg text-muted-foreground mb-4">By {manga.author}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {getCategoryNames(manga.categoryIds).map(name => (
                <Badge key={name} variant="outline">{name}</Badge>
            ))}
          </div>
          <p className="text-foreground/80 leading-relaxed">{manga.description}</p>
          
          {chapters.length > 0 && (
            <Link href={`/manga/${manga.id}/chapter/${chapters[0].id}`}>
                <Button size="lg" className="mt-6">
                <BookOpen className="mr-2 h-5 w-5" />
                Start Reading
                </Button>
            </Link>
          )}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">Chapters</h2>
        <Card>
          <CardContent className="p-4 space-y-2">
            {chapters.length > 0 ? (
              chapters.map((chapter) => (
                <Link
                  key={chapter.id}
                  href={`/manga/${manga.id}/chapter/${chapter.id}`}
                  passHref
                >
                  <div className="block p-4 rounded-md hover:bg-muted transition-colors cursor-pointer">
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
  );
}
