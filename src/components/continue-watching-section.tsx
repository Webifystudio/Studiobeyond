import React from 'react';
import { continueWatching } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, PlusCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function ContinueWatchingSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Continue Watching</h2>
        <a href="#" className="text-sm font-semibold text-primary">
          View all
        </a>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible md:pb-0">
        {continueWatching.map((item) => (
          <div key={item.id} className="w-4/5 flex-shrink-0 md:w-auto md:flex-shrink">
            <Card className="overflow-hidden border-0 bg-card">
              <CardContent className="flex p-3 gap-4">
                <div className="relative aspect-video w-1/2 flex-shrink-0">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="rounded-md object-cover"
                    data-ai-hint={item.imageHint}
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 hover:text-white">
                      <Play className="h-6 w-6" />
                    </Button>
                  </div>
                </div>
                <div className="w-1/2 space-y-2">
                  <h3 className="font-semibold text-sm truncate">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                  <Progress value={item.progress} className="h-1" />
                  <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">{item.timeLeft}</p>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <PlusCircle className="h-4 w-4" />
                      </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
}
