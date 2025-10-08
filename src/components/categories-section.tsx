import React from 'react';
import { categories } from '@/lib/data';
import Image from 'next/image';

export default function CategoriesSection() {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold md:text-2xl">Categories</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {categories.map((category) => (
          <div key={category.id} className="flex items-center gap-3">
            <div className="relative h-12 w-12 shrink-0 md:h-16 md:w-16">
              <Image
                src={category.imageUrl}
                alt={category.name}
                fill
                className="object-contain"
                data-ai-hint={category.imageHint}
              />
            </div>
            <div>
              <h3 className="font-semibold text-sm md:text-base">{category.name}</h3>
              <p className="text-xs text-muted-foreground">100+ titles</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
