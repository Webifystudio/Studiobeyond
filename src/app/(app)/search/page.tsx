
'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getMangas, type Manga } from '@/lib/firebase/mangas';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  
  const [allMangas, setAllMangas] = useState<Manga[]>([]);
  const [filteredMangas, setFilteredMangas] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAndFilterMangas = async () => {
      setLoading(true);
      try {
        const mangaData = await getMangas();
        setAllMangas(mangaData);
        
        if (query) {
          const results = mangaData.filter(manga =>
            manga.title.toLowerCase().includes(query.toLowerCase())
          );
          setFilteredMangas(results);
        } else {
          setFilteredMangas([]);
        }
      } catch (error) {
        console.error('Error fetching mangas for search:', error);
        setFilteredMangas([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAndFilterMangas();
  }, [query]);

  const clearSearch = () => {
    router.push('/dashboard');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
            <Search className="h-6 w-6 text-muted-foreground" />
            <h1 className="text-2xl font-bold tracking-tight">
            Search Results {query && `for "${query}"`}
            </h1>
        </div>
        {query && <Button variant="ghost" onClick={clearSearch}>Clear Search</Button>}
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
      ) : filteredMangas.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8">
          {filteredMangas.map((manga) => (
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
          <Search className="h-16 w-16 text-muted-foreground/50" />
          <h2 className="mt-4 text-xl font-semibold">No results found</h2>
          <p className="mt-2 text-muted-foreground">
            {query ? `We couldn't find any manga matching "${query}".` : 'Try searching for a manga in the bar above.'}
          </p>
        </div>
      )}
    </div>
  );
}
