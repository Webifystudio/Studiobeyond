
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { getCategories, type Category } from '@/lib/firebase/categories';
import { Skeleton } from '@/components/ui/skeleton';

export default function CategoriesSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesData = await getCategories();
        setCategories(categoriesData);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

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
        {categories.map((category) => (
          <div key={category.id} className="flex flex-shrink-0 items-center gap-3 md:flex-shrink">
            <div className="relative h-12 w-12 shrink-0 md:h-16 md:w-16">
              <Image
                src={category.imageUrl}
                alt={category.name}
                fill
                className="object-cover rounded-md"
              />
            </div>
            <div>
              <h3 className="whitespace-nowrap font-semibold text-sm md:text-base">{category.name}</h3>
              <p className="text-xs text-muted-foreground">100+ titles</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
