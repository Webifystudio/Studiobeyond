import React from 'react';
import { newReleases } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

export default function NewReleasesSection() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">New Releases</h2>
        <a href="#" className="text-sm font-semibold text-primary">
          View all
        </a>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
        {newReleases.map((item) => (
          <div key={item.id} className="w-4/5 flex-shrink-0 md:w-auto md:flex-shrink">
            <Card className="overflow-hidden border-0 bg-transparent">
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
            <div className="mt-2 flex items-start gap-2">
              <span className="text-4xl font-black text-muted-foreground/50">{item.rank}</span>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
