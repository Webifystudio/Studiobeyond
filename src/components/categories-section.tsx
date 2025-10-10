'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getCategories, type Category } from '@/lib/firebase/categories';
import { getMangas, type Manga } from '@/lib/firebase/mangas';
import { Skeleton } from '@/components/ui/skeleton';

export default function CategoriesSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [mangas, setMangas] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesData, mangasData] = await Promise.all([
          getCategories(),
          getMangas(),
        ]);
        setCategories(categoriesData);
        setMangas(mangasData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    mangas.forEach(manga => {
      manga.categoryIds?.forEach(catId => {
        counts.set(catId, (counts.get(catId) || 0) + 1);
      });
    });
    return counts;
  }, [mangas]);

  if (loading) {
    return (
      <section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="h-16 w-16 rounded-md" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (categories.length === 0) {
    return (
        <section className='text-center text-muted-foreground'>
            <p>No categories available.</p>
        </section>
    )
  }

  return (
    <section>
      <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-x-visible md:pb-0">
        {categories.map((category) => {
          const count = categoryCounts.get(category.id) || 0;
          return (
            <Link key={category.id} href={`/category/${category.id}`} className="group">
              <div className="flex flex-shrink-0 items-center gap-3 md:flex-shrink">
                <div className="relative h-12 w-12 shrink-0 md:h-16 md:w-16">
                  <Image
                    src={category.imageUrl}
                    alt={category.name}
                    fill
                    className="object-cover rounded-md transition-transform group-hover:scale-110"
                  />
                </div>
                <div>
                  <h3 className="whitespace-nowrap font-semibold text-sm md:text-base group-hover:text-primary">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{count} title{count !== 1 ? 's' : ''}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
