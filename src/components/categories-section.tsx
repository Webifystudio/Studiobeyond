import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { categories } from '@/lib/data';
import Image from 'next/image';

export default function CategoriesSection() {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold md:text-2xl">Categories</h2>
      <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-visible lg:grid-cols-8">
        {categories.map((category) => (
          <div key={category.id} className="w-28 shrink-0 md:w-auto">
            <Card className="overflow-hidden rounded-lg">
              <CardContent className="relative aspect-[2/3] p-0">
                <Image
                  src={category.imageUrl}
                  alt={category.name}
                  fill
                  className="object-cover"
                  data-ai-hint={category.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <h3 className="absolute bottom-2 left-2 text-sm font-semibold text-white">
                  {category.name}
                </h3>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
}
