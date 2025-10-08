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
import { ContentCard } from "@/components/content-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

const genres = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Horror', 'Thriller'];

export default function DashboardPage() {
  const trending = [...contentData].sort((a, b) => b.rating - a.rating).slice(0, 10);
  const newReleases = [...contentData].sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 10);
  const heroContent = contentData.find(c => c.id === '1'); // Cybernetic City
  const heroImage = PlaceHolderImages.find(p => p.id === 'vivid-hero-1');

  const heroSideContent = contentData.slice(1, 5);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {heroContent && heroImage && (
          <div className="lg:col-span-2 relative rounded-xl overflow-hidden h-[60vh]">
            <Image
              src={heroImage.imageUrl}
              alt={heroContent.title}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
              <h1 className="text-4xl lg:text-5xl font-bold drop-shadow-lg">{heroContent.title}</h1>
              <p className="mt-2 max-w-xl text-md text-gray-300 drop-shadow-md">{heroContent.description}</p>
              <div className="mt-6 flex gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full text-lg px-8 py-6 text-primary-foreground font-semibold">
                  <PlayCircle className="mr-2 h-6 w-6" />
                  Play
                </Button>
                <Button size="icon" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 rounded-full">
                  <Plus className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </div>
        )}
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Top Picks</h2>
                <Button variant="link" className="text-primary">See All</Button>
            </div>
            <div className="flex flex-col gap-4">
            {heroSideContent.map(item => (
                <div key={item.id} className="flex items-center gap-4 bg-card p-2 rounded-lg">
                    <Image src={item.image.url} alt={item.title} width={100} height={75} className="rounded-md object-cover aspect-[4/3]" data-ai-hint={item.image.hint} />
                    <div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.genre}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="ml-auto">
                        <PlayCircle className="h-6 w-6 text-primary" />
                    </Button>
                </div>
            ))}
            </div>
        </div>
      </section>

      {/* Genres Section */}
      <section>
          <h2 className="text-2xl font-semibold mb-4">Genres</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {genres.map(genre => (
                  <div key={genre} className="bg-card p-4 rounded-lg text-center font-semibold hover:bg-secondary transition-colors cursor-pointer">
                      {genre}
                  </div>
              ))}
          </div>
      </section>

      {/* Trending Now Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Trending Now</h2>
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {trending.map((item, index) => (
              <CarouselItem key={item.id} className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                 <div className="flex items-end gap-2">
                    <div className="text-8xl font-bold text-muted" style={{ WebkitTextStroke: '2px hsl(var(--border))', lineHeight: 0.8 }}>{index + 1}</div>
                    <ContentCard item={item} className="w-full" />
                 </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-4" />
          <CarouselNext className="-right-4" />
        </Carousel>
      </section>

      {/* Recently Released Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Recently Released</h2>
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
    </div>
  );
}
