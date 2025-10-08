import Image from "next/image";
import Link from "next/link";
import { PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { contentData } from "@/lib/data";
import { ContentCard } from "@/components/content-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function DashboardPage() {
  const trending = [...contentData].sort((a, b) => b.rating - a.rating).slice(0, 10);
  const newReleases = [...contentData].sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 10);
  const heroContent = contentData.find(c => c.id === '1'); // Cybernetic City
  const heroImage = PlaceHolderImages.find(p => p.id === 'vivid-hero-1');

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      {heroContent && heroImage && (
         <section className="relative -mx-4 -mt-4 sm:-mx-6 sm:-mt-6 h-[70vh] w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] flex items-center justify-start">
            <Image
              src={heroImage.imageUrl}
              alt={heroContent.title}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
            <div className="relative z-10 p-8 md:p-12 lg:p-16 text-foreground max-w-2xl">
                <h1 className="text-5xl lg:text-7xl font-headline font-bold drop-shadow-lg">{heroContent.title}</h1>
                <p className="mt-4 max-w-xl text-lg text-muted-foreground drop-shadow-md">{heroContent.description}</p>
                <div className="mt-8 flex gap-4">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full text-lg px-8 py-6">
                        <PlayCircle className="mr-2 h-6 w-6" />
                        Play Now
                    </Button>
                    <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 rounded-full text-lg px-8 py-6">
                        More Info
                    </Button>
                </div>
            </div>
      </section>
      )}

      {/* Recommended For You Section */}
      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4">Recommended For You</h2>
        <Carousel opts={{ align: "start", loop: true }}>
          <CarouselContent>
            {newReleases.map((item) => (
              <CarouselItem key={item.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                <ContentCard item={item} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-12" />
          <CarouselNext className="mr-12" />
        </Carousel>
      </section>

      {/* Trending Now Section */}
      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4">Trending Now</h2>
        <Carousel opts={{ align: "start", loop: true }}>
          <CarouselContent>
            {trending.map((item) => (
              <CarouselItem key={item.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                <ContentCard item={item} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-12" />
          <CarouselNext className="mr-12" />
        </Carousel>
      </section>
    </div>
  );
}
