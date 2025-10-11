
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { getManga, type Manga } from '@/lib/firebase/mangas';
import { Skeleton } from './ui/skeleton';
import Link from 'next/link';

export default function ContinueWatchingSection() {
  const [mangas, setMangas] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContinueReading = async () => {
      setLoading(true);
      const storedIdsJson = localStorage.getItem('continueReading');
      if (storedIdsJson) {
        const storedIds = JSON.parse(storedIdsJson) as string[];
        if (storedIds.length > 0) {
          try {
            const mangaPromises = storedIds.map(id => getManga(id));
            const mangaResults = await Promise.all(mangaPromises);
            const validMangas = mangaResults.filter(m => m !== null) as Manga[];
            // Ensure the order is the same as in localStorage (most recent first)
            const orderedMangas = storedIds.map(id => validMangas.find(m => m.id === id)).filter(Boolean) as Manga[];
            setMangas(orderedMangas);
          } catch (error) {
            console.error("Failed to fetch mangas for continue reading:", error);
          }
        }
      }
      setLoading(false);
    };
    fetchContinueReading();
  }, []);

  if (loading) {
    return (
      <section className="space-y-4">
        <Skeleton className="h-6 w-40" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      </section>
    )
  }

  if (mangas.length === 0) {
    return null; // Don't show the section if there's nothing to continue reading
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Continue Reading</h2>
        <a href="#" className="text-sm font-semibold text-primary">
          View all
        </a>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mangas.map((item) => (
          <div key={item.id}>
            <Link href={`/manga/${item.id}`}>
              <Card className="overflow-hidden border-0 bg-card hover:bg-muted transition-colors">
                <CardContent className="flex items-center gap-3 p-3">
                  <div className="relative h-16 w-16 flex-shrink-0">
                    <Image
                      src={item.coverImageUrl}
                      alt={item.title}
                      fill
                      className="rounded-md object-cover"
                    />
                  </div>
                  <div className="flex-grow space-y-1 overflow-hidden">
                    <h3 className="truncate font-semibold text-sm">{item.title}</h3>
                    <p className="truncate text-xs text-muted-foreground">{item.author}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                    <PlusCircle className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
