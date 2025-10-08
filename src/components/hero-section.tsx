'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { featuredContent, sideContent } from '@/lib/data';
import { PlayCircle } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Carousel>
          <CarouselContent>
            {featuredContent.map((item) => (
              <CarouselItem key={item.id}>
                <Card className="overflow-hidden border-0">
                  <CardContent className="relative aspect-video h-full p-0">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover"
                      data-ai-hint={item.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6 md:p-8 lg:p-12">
                      <div className="w-full max-w-md space-y-4 text-white">
                         <Image 
                            src={item.logoUrl}
                            alt={`${item.title} logo`}
                            width={80}
                            height={80}
                            className="mb-4 rounded-full"
                            data-ai-hint="anime logo"
                         />
                        <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl">
                          {item.title}
                        </h2>
                        <p className="text-sm text-gray-300 md:text-base">
                          {item.description}
                        </p>
                        <Button className="mt-4 gap-2 bg-primary hover:bg-primary/80">
                          <PlayCircle />
                          Read Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1 lg:space-y-4">
        {sideContent.map((item) => (
          <Card key={item.id} className="overflow-hidden bg-card">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="relative aspect-square h-24 w-24 flex-shrink-0">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="rounded-md object-cover"
                  data-ai-hint={item.imageHint}
                />
              </div>
              <div className="flex flex-col justify-between self-stretch">
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <Button variant="outline" size="sm" className="mt-2 w-fit gap-2 border-primary text-primary hover:bg-primary/10 hover:text-primary">
                    <PlayCircle size={16} />
                    Watch
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
