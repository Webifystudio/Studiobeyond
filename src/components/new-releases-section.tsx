
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { getMangas, type Manga } from '@/lib/firebase/mangas';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

export default function NewReleasesSection() {
  const [mangas, setMangas] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMangas = async () => {
      try {
        const mangaData = await getMangas();
        setMangas(mangaData);
      } catch (error) {
        console.error('Failed to fetch mangas:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMangas();
  }, []);

  if (loading) {
    return (
      <section>
        <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-6 w-16" />
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 mt-4 md:grid md:grid-cols-4 md:overflow-x-visible md:pb-0">
          {Array.from({ length: 4 }).map((_, i) => (
             <div key={i} className="w-4/5 flex-shrink-0 md:w-auto md:flex-shrink">
                <Skeleton className="aspect-[3/4] w-full rounded-lg" />
                <div className="mt-2 flex items-start gap-2">
                    <Skeleton className="h-10 w-8" />
                    <div className='flex-grow mt-2'>
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-3 w-1/2 mt-1" />
                    </div>
                </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">New Releases</h2>
        <a href="#" className="text-sm font-semibold text-primary">
          View all
        </a>
      </div>
      {mangas.length === 0 ? (
          <div className='text-center text-muted-foreground py-8'>
              <p>No new manga releases yet. Check back soon!</p>
          </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mangas.map((item, index) => (
            <Link key={item.id} href={`/manga/${item.id}`} className="group">
                <Card className="overflow-hidden border-0 bg-transparent shadow-none">
                <CardContent className="p-0">
                    <div className="relative w-full aspect-[3/4]">
                    <Image
                        src={item.coverImageUrl}
                        alt={item.title}
                        fill
                        className="rounded-lg object-cover transition-transform group-hover:scale-105"
                    />
                    </div>
                </CardContent>
                </Card>
                <div className="mt-2 flex items-start gap-2">
                <span className="text-4xl font-black text-muted-foreground/50">{index + 1}</span>
                <div>
                    <h3 className="font-semibold line-clamp-1 group-hover:text-primary">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.author}</p>
                </div>
                </div>
            </Link>
            ))}
        </div>
      )}
    </section>
  );
}
