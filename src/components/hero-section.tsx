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
    <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-4">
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

      <div className="grid grid-cols-2 gap-4 pt-4 lg:grid-cols-1 lg:pt-0">
        {sideContent.map((item) => (
          <Card key={item.id} className="overflow-hidden bg-card">
            <CardContent className="flex items-center gap-2 p-2 md:gap-4 md:p-4">
              <div className="relative aspect-square h-20 w-20 flex-shrink-0 md:h-24 md:w-24">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="rounded-md object-cover"
                  data-ai-hint={item.imageHint}
                />
              </div>
              <div className="flex flex-col justify-between self-stretch overflow-hidden">
                <div>
                  <h3 className="truncate text-sm font-semibold md:text-base">{item.title}</h3>
                  <p className="truncate text-xs text-muted-foreground md:text-sm">
                    {item.description}
                  </p>
                </div>
                <Button variant="outline" size="sm" className="mt-2 h-8 w-fit gap-1 px-2 text-xs md:h-9 md:gap-2 md:px-3 md:text-sm border-primary text-primary hover:bg-primary/10 hover:text-primary">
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
