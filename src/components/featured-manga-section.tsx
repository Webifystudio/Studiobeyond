
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { getMangas, type Manga } from '@/lib/firebase/mangas';
import { getCategories, type Category } from '@/lib/firebase/categories';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, Star, BookOpen, ThumbsUp } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

export default function FeaturedManga() {
  const [manga, setManga] = useState<Manga | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRandomManga = async () => {
      setLoading(true);
      try {
        const [allMangas, allCategories] = await Promise.all([
            getMangas(),
            getCategories()
        ]);
        
        if (allMangas.length > 0) {
          // Select a manga with some views and ratings for a better showcase
          const sortedMangas = allMangas.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
          const featured = sortedMangas.find(m => (m.viewCount || 0) > 10) || sortedMangas[0];
          setManga(featured);
        }
        setCategories(allCategories);
      } catch (error) {
        console.error("Failed to fetch random manga:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRandomManga();
  }, []);

  const getCategoryNames = (categoryIds: string[]) => {
    if (!categoryIds || !categories) return [];
    return categoryIds.map(id => categories.find(cat => cat.id === id)?.name).filter(Boolean) as string[];
  };

  const formatCount = (count: number = 0) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  if (loading) {
    return (
        <section>
             <Card className="relative overflow-hidden border-0 bg-card text-card-foreground">
                <div className="relative">
                <CardContent className="grid grid-cols-1 gap-6 p-4 md:grid-cols-3 md:p-8">
                    <div className="col-span-1 flex items-center justify-center">
                         <Skeleton className="h-64 w-48 md:h-80 md:w-56 rounded-lg" />
                    </div>
                    <div className="col-span-1 flex flex-col justify-center space-y-4 md:col-span-2">
                        <div className="flex items-center space-x-4">
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-4 w-16" />
                        </div>
                        <Skeleton className="h-10 w-3/4" />
                        <Skeleton className="h-20 w-full" />
                         <div className="flex items-center gap-2">
                            <Skeleton className="h-5 w-24" />
                         </div>
                         <div className="flex flex-wrap gap-2">
                             <Skeleton className="h-6 w-20" />
                             <Skeleton className="h-6 w-20" />
                         </div>
                        <div className="pt-4">
                            <Skeleton className="h-12 w-32" />
                        </div>
                    </div>
                </CardContent>
                </div>
             </Card>
        </section>
    );
  }

  if (!manga) {
    return null; // Don't render anything if no manga is found
  }

  const categoryNames = getCategoryNames(manga.categoryIds || []);
  const rating = manga.averageRating || 0;
  const ratingCount = manga.ratingCount || 0;

  return (
    <section>
      <Card className="relative overflow-hidden border-0 bg-card text-card-foreground">
        <Image
          src={manga.coverImageUrl}
          alt={`Background for ${manga.title}`}
          fill
          className="object-cover opacity-20 blur-xl scale-110"
        />
        <div className="relative">
          <CardContent className="grid grid-cols-1 gap-6 p-4 md:grid-cols-3 md:p-8">
            <div className="col-span-1 flex items-center justify-center">
                <Link href={`/manga/${manga.id}`} className="group">
                    <div className="relative h-64 w-48 md:h-80 md:w-56">
                        <Image
                        src={manga.coverImageUrl}
                        alt={manga.title}
                        fill
                        className="rounded-lg object-cover shadow-2xl transition-transform group-hover:scale-105"
                        />
                    </div>
                </Link>
            </div>
            <div className="col-span-1 flex flex-col justify-center space-y-4 md:col-span-2">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{formatCount(manga.viewCount)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <ThumbsUp className="h-4 w-4" />
                  <span>...</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold md:text-5xl">{manga.title}</h2>
              <p className="text-sm text-muted-foreground md:text-base line-clamp-3">
                {manga.description}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                   {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}`}
                      />
                    ))}
                </div>
                <span className="font-bold">{rating.toFixed(1)}</span>
                <span className="text-sm text-muted-foreground">({formatCount(ratingCount)} reviews)</span>
              </div>
               <div className="flex flex-wrap gap-2">
                {categoryNames.map((category) => (
                  <Badge key={category} variant="outline">{category}</Badge>
                ))}
              </div>
              <div className="pt-4">
                <Link href={`/manga/${manga.id}`}>
                    <Button size="lg" className="gap-2 bg-primary hover:bg-primary/80">
                      <>
                        <BookOpen />
                        Read Now
                      </>
                    </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </section>
  );
}
