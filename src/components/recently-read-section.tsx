import React from 'react';
import { recentlyRead } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Eye, ThumbsUp } from 'lucide-react';

export default function RecentlyReadSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Recently Read</h2>
        <a href="#" className="text-sm font-semibold text-primary">
          View all
        </a>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
        {recentlyRead.map((item) => (
          <div key={item.id} className="w-4/5 flex-shrink-0 md:w-auto md:flex-shrink">
            <Card className="overflow-hidden border-0 bg-transparent shadow-none">
              <CardContent className="p-0">
                <div className="relative aspect-video w-full">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="rounded-lg object-cover"
                    data-ai-hint={item.imageHint}
                  />
                </div>
              </CardContent>
            </Card>
            <div className="mt-2">
              <h3 className="font-semibold truncate">{item.title}</h3>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  <span>{item.views}</span>
                </div>
                <div className="flex items-center gap-1">
                  <ThumbsUp className="h-3 w-3" />
                  <span>{item.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 text-yellow-400" />
                  <span>{item.rating}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
