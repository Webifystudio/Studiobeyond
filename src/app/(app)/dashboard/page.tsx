import React from "react";
import Image from "next/image";
import { PlayCircle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { contentData } from "@/lib/data";
import { ContentCard, ContinueWatchingCard, TrendingCard } from "@/components/content-card";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  Clapperboard,
  Flame,
  Heart,
  Home,
  Library,
  Play,
  Podcast,
  Radio,
  Rocket,
  Search,
  Share2,
  Tv,
} from 'lucide-react';


const genres = [
  { name: 'Action', icon: <Flame /> },
  { name: 'Comedy', icon: <Clapperboard /> },
  { name: 'Drama', icon: <Tv /> },
  { name: 'Sci-Fi', icon: <Rocket /> },
  { name: 'Horror', icon: <Heart /> },
  { name: 'Thriller', icon: <Radio /> },
  { name: 'Slice of Life', icon: <Share2 /> },
  { name: 'Adventure', icon: <Podcast /> },
];

export default function DashboardPage() {
  const trending = [...contentData].sort((a, b) => b.rating - a.rating).slice(0, 5);
  const newReleases = [...contentData].sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 10);
  const continueWatching = contentData.slice(5, 10).map(item => ({ ...item, progress: Math.random() * 100 }));
  const heroContent = contentData.find(c => c.title === 'Demon Slayer'); 
  const heroImage = { imageUrl: '/demon-slayer-hero.jpg' };
  
  const spotlightContent = contentData.find(c => c.title === 'Chainsaw Man');
  const spotlightImage = { imageUrl: '/chainsaw-man-spotlight.jpg' };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      {heroContent && heroImage && (
        <section className="relative w-full h-[50vh] rounded-2xl overflow-hidden">
           <Image
              src={heroImage.imageUrl}
              alt={heroContent.title}
              fill
              className="object-cover object-top"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white flex flex-col items-start">
              <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg font-headline">{heroContent.title}</h1>
              <div className="flex items-center gap-2 mt-4">
                <Badge variant="secondary" className="bg-white/10 text-white backdrop-blur-sm">Action</Badge>
                <Badge variant="secondary" className="bg-white/10 text-white backdrop-blur-sm">Fantasy</Badge>
                <Badge variant="secondary" className="bg-white/10 text-white backdrop-blur-sm">9.5/10</Badge>
              </div>
              <Button size="lg" className="mt-6 bg-primary hover:bg-primary/90 rounded-full text-lg px-8 py-6 font-bold text-background shadow-lg shadow-primary/30">
                <PlayCircle className="mr-2 h-6 w-6" />
                Watch Now
              </Button>
            </div>
        </section>
      )}

      {/* Genre Section */}
      <section>
        <h2 className="text-2xl font-bold mb-4 font-headline">Genres</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {genres.map(genre => (
             <div key={genre.name} className="flex flex-col items-center justify-center gap-2 bg-card p-4 rounded-xl text-center font-semibold hover:bg-secondary transition-colors cursor-pointer aspect-square">
                <div className="text-primary">{React.cloneElement(genre.icon, { size: 32 })}</div>
                <span>{genre.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Shows Section */}
      <section>
        <h2 className="text-2xl font-bold mb-4 font-headline">Trending Shows</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending.map((item, index) => (
            <TrendingCard key={item.id} item={item} rank={index + 1} />
          ))}
        </div>
      </section>
      
      {/* Continue Watching Section */}
      <section>
        <h2 className="text-2xl font-bold mb-4 font-headline">Continue Watching</h2>
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {continueWatching.map((item) => (
              <CarouselItem key={item.id} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                <ContinueWatchingCard item={item} progress={item.progress} />
              </CarouselItem>
            ))}
          </CarouselContent>
           <CarouselPrevious className="-left-4" />
          <CarouselNext className="-right-4" />
        </Carousel>
      </section>

      {/* Recently Featured Section */}
      <section>
        <h2 className="text-2xl font-bold mb-4 font-headline">Recently Featured</h2>
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {newReleases.map((item) => (
              <CarouselItem key={item.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                <ContentCard item={item} />
              </CarouselItem>
            ))}
          </CarouselContent>
           <CarouselPrevious className="-left-4" />
          <CarouselNext className="-right-4" />
        </Carousel>
      </section>

      {/* Spotlight Section */}
      {spotlightContent && spotlightImage && (
        <section className="relative w-full h-[50vh] rounded-2xl overflow-hidden mt-16">
           <Image
              src={spotlightImage.imageUrl}
              alt={spotlightContent.title}
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
            <div className="absolute top-1/2 -translate-y-1/2 left-0 p-8 md:p-12 text-white flex flex-col items-start max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold drop-shadow-lg font-headline">{spotlightContent.title}</h2>
              <div className="flex items-center gap-2 mt-4">
                <Badge variant="secondary" className="bg-white/10 text-white backdrop-blur-sm">Action</Badge>
                <Badge variant="secondary" className="bg-white/10 text-white backdrop-blur-sm">Fantasy</Badge>
                <Badge variant="secondary" className="bg-white/10 text-white backdrop-blur-sm">12 Episodes</Badge>
              </div>
              <p className="mt-4 text-md text-gray-300 drop-shadow-md line-clamp-3">{spotlightContent.description}</p>
              <Button size="lg" className="mt-6 bg-primary hover:bg-primary/90 rounded-full text-lg px-8 py-6 font-bold text-background shadow-lg shadow-primary/30">
                <Play className="mr-2 h-6 w-6" />
                Watch Now
              </Button>
            </div>
        </section>
      )}

    </div>
  );
}
