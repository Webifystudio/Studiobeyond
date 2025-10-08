import React from 'react';
import { continueWatching } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function ContinueWatchingSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Continue Reading</h2>
        <a href="#" className="text-sm font-semibold text-primary">
          View all
        </a>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {continueWatching.slice(0, 3).map((item) => (
          <div key={item.id}>
            <Card className="overflow-hidden border-0 bg-card">
              <CardContent className="flex items-center gap-3 p-3">
                <div className="relative h-16 w-16 flex-shrink-0">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="rounded-md object-cover"
                    data-ai-hint={item.imageHint}
                  />
                </div>
                <div className="flex-grow space-y-1 overflow-hidden">
                  <h3 className="truncate font-semibold text-sm">{item.title}</h3>
                  <p className="truncate text-xs text-muted-foreground">{item.subtitle}</p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                  <PlusCircle className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
}
