
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Eye, ThumbsUp } from 'lucide-react';
import { getManga, type Manga } from '@/lib/firebase/mangas';
import { Skeleton } from './ui/skeleton';
import Link from 'next/link';

export default function RecentlyReadSection() {
  const [mangas, setMangas] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentlyRead = async () => {
      setLoading(true);
      const storedIdsJson = localStorage.getItem('recentlyRead');
      if (storedIdsJson) {
        const storedIds = JSON.parse(storedIdsJson) as string[];
        if (storedIds.length > 0) {
          try {
            const mangaPromises = storedIds.map(id => getManga(id));
            const mangaResults = await Promise.all(mangaPromises);
            const validMangas = mangaResults.filter(m => m !== null) as Manga[];
            // Ensure the order is the same as in localStorage (most recent first)
             const orderedMangas = storedIds.map(id => validMangas.find(m => m.id === id)).filter(Boolean) as Manga[];
            setMangas(orderedMangas.slice(0, 4)); // Limit to 4
          } catch (error) {
            console.error("Failed to fetch recently read mangas:", error);
          }
        }
      }
      setLoading(false);
    };

    fetchRecentlyRead();
  }, []);

  if (loading) {
    return (
      <section className="space-y-4">
        <Skeleton className="h-6 w-36" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
             <div key={i}>
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-4 w-3/4 mt-2" />
                <Skeleton className="h-3 w-1/2 mt-1" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (mangas.length === 0) {
    return null; // Hide if no recently read manga
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Recently Read</h2>
        <a href="#" className="text-sm font-semibold text-primary">
          View all
        </a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {mangas.map((item) => (
          <Link key={item.id} href={`/manga/${item.id}`} className="group">
            <Card className="overflow-hidden border-0 bg-transparent shadow-none">
              <CardContent className="p-0">
                <div className="relative w-full h-40">
                  <Image
                    src={item.coverImageUrl}
                    alt={item.title}
                    fill
                    className="rounded-lg object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
              </CardContent>
            </Card>
            <div className="mt-2">
              <h3 className="font-semibold truncate group-hover:text-primary">{item.title}</h3>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  <span>{item.viewCount || 0}</span>
                </div>
                <div className="flex items-center gap-1">
                  <ThumbsUp className="h-3 w-3" />
                  <span>...</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 text-yellow-400" />
                  <span>{item.averageRating?.toFixed(1) || '0.0'}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

