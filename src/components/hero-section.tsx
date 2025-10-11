
'use client';

import React, { useEffect, useState } from 'react';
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
import { getSliders, type Slider } from '@/lib/firebase/sliders';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';

export default function HeroSection() {
  const [sliders, setSliders] = useState<Slider[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchSliders = async () => {
      try {
        const slidersData = await getSliders();
        setSliders(slidersData);
      } catch (error) {
        console.error('Failed to fetch sliders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSliders();
  }, []);

  const handleReadNowClick = (mangaId: string) => {
    router.push(`/manga/${mangaId}`);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1">
        <Skeleton className="aspect-video w-full rounded-lg md:aspect-[2.4/1] lg:aspect-video" />
      </div>
    );
  }

  if (sliders.length === 0) {
    return (
       <div className="grid grid-cols-1">
         <Card className="overflow-hidden border-0">
            <CardContent className="relative aspect-[16/10] md:aspect-[2.4/1] lg:aspect-video h-full p-0 flex items-center justify-center bg-muted">
                 <div className="text-center text-muted-foreground">
                    <p>No sliders have been added yet.</p>
                    <p>Add a new slider from the admin panel.</p>
                 </div>
            </CardContent>
         </Card>
       </div>
    )
  }

  return (
    <div className="grid grid-cols-1">
      <div className="w-full">
        <Carousel>
          <CarouselContent>
            {sliders.map((slider) => (
              <CarouselItem key={slider.id}>
                <Card className="overflow-hidden border-0">
                  <CardContent className="relative aspect-[16/10] md:aspect-[2.4/1] lg:aspect-video h-full p-0">
                    <Image
                      src={slider.imageUrl}
                      alt={slider.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-4 md:p-8 lg:p-12">
                      <div className="w-full max-w-md space-y-2 text-white">
                        <h2 className="text-lg md:text-xl font-bold lg:text-4xl">
                          {slider.title}
                        </h2>
                        <p className="text-xs text-gray-300 md:text-sm line-clamp-2">
                          {slider.description}
                        </p>
                        <Button 
                          size="sm" 
                          className="mt-2 bg-primary hover:bg-primary/80 md:mt-4 md:h-10 md:px-4 md:py-2"
                          onClick={() => handleReadNowClick(slider.mangaId)}
                        >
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
