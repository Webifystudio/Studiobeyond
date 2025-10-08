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
import { featuredContent } from '@/lib/data';
import { PlayCircle } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="grid grid-cols-1">
      <div className="w-full">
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
                    <div className="absolute bottom-0 left-0 p-4 md:p-8 lg:p-12">
                      <div className="w-full max-w-md space-y-2 text-white">
                         <Image 
                            src={item.logoUrl}
                            alt={`${item.title} logo`}
                            width={60}
                            height={60}
                            className="mb-2 rounded-full h-12 w-12 md:mb-4 md:h-20 md:w-20"
                            data-ai-hint="anime logo"
                         />
                        <h2 className="text-lg font-bold md:text-3xl lg:text-4xl">
                          {item.title}
                        </h2>
                        <p className="text-xs text-gray-300 md:text-base line-clamp-2 md:line-clamp-none">
                          {item.description}
                        </p>
                        <Button size="sm" className="mt-2 gap-2 bg-primary hover:bg-primary/80 md:mt-4 md:h-10 md:px-4 md:py-2">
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
    </div>
  );
}
