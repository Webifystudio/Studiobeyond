
'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getMangas, type Manga } from '@/lib/firebase/mangas';
import { getCategory, type Category } from '@/lib/firebase/categories';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tag, Book } from 'lucide-react';

export default function CategoryPage() {
  const params = useParams();
  const categoryId = params.id as string;
  
  const [category, setCategory] = useState<Category | null>(null);
  const [mangas, setMangas] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!categoryId) return;

    const fetchCategoryMangas = async () => {
      setLoading(true);
      try {
        const [categoryData, allMangas] = await Promise.all([
          getCategory(categoryId),
          getMangas(),
        ]);
        
        setCategory(categoryData);

        const filtered = allMangas.filter(manga =>
          manga.categoryIds?.includes(categoryId)
        );
        setMangas(filtered);

      } catch (error) {
        console.error('Error fetching category mangas:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryMangas();
  }, [categoryId]);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2">
        {loading ? (
          <Skeleton className="h-8 w-48" />
        ) : (
          <>
            <Tag className="h-6 w-6 text-muted-foreground" />
            <h1 className="text-2xl font-bold tracking-tight">
              Category: {category?.name || 'Unknown'}
            </h1>
          </>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i}>
              <Skeleton className="aspect-[3/4] w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4 mt-2" />
              <Skeleton className="h-3 w-1/2 mt-1" />
            </div>
          ))}
        </div>
      ) : mangas.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8">
          {mangas.map((manga) => (
            <Link key={manga.id} href={`/manga/${manga.id}`} className="group">
              <Card className="overflow-hidden border-0 bg-transparent shadow-none">
                <CardContent className="p-0">
                  <div className="relative w-full aspect-[3/4]">
                    <Image
                      src={manga.coverImageUrl}
                      alt={manga.title}
                      fill
                      className="rounded-lg object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                </CardContent>
              </Card>
              <div className="mt-2">
                <h3 className="font-semibold line-clamp-2 group-hover:text-primary">{manga.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-1">{manga.author}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-16">
          <Book className="h-16 w-16 text-muted-foreground/50" />
          <h2 className="mt-4 text-xl font-semibold">No Manga Found</h2>
          <p className="mt-2 text-muted-foreground">
            There are no manga assigned to the &quot;{category?.name}&quot; category yet.
          </p>
        </div>
      )}
    </div>
  );
}
