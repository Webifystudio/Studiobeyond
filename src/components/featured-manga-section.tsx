
import React from 'react';
import Image from 'next/image';
import { featuredManga } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, Eye, ThumbsUp, Star, Bookmark, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function FeaturedManga() {
  const item = featuredManga;

  return (
    <section>
      <Card className="relative overflow-hidden border-0 bg-card text-card-foreground">
        <Image
          src={item.backgroundImageUrl}
          alt={`Background for ${item.title}`}
          fill
          className="object-cover opacity-20"
          data-ai-hint={item.backgroundImageHint}
        />
        <div className="relative">
          <CardContent className="grid grid-cols-1 gap-6 p-4 md:grid-cols-3 md:p-8">
            <div className="col-span-1 flex items-center justify-center">
                <Link href={`/manga/${item.id}`} className="group">
                    <div className="relative h-64 w-48 md:h-80 md:w-56">
                        <Image
                        src={item.coverImageUrl}
                        alt={item.title}
                        fill
                        className="rounded-lg object-cover shadow-2xl transition-transform group-hover:scale-105"
                        data-ai-hint={item.coverImageHint}
                        />
                    </div>
                </Link>
            </div>
            <div className="col-span-1 flex flex-col justify-center space-y-4 md:col-span-2">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Download className="h-4 w-4" />
                  <span>{item.downloads}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{item.views}</span>
                </div>
                <div className="flex items-center gap-1">
                  <ThumbsUp className="h-4 w-4" />
                  <span>{item.likes}</span>
                </div>
                 <div className="flex items-center gap-1">
                  <Bookmark className="h-4 w-4" />
                  <span>Save</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold md:text-5xl">{item.title}</h2>
              <p className="text-sm text-muted-foreground md:text-base line-clamp-3">
                {item.description}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                   {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < Math.floor(item.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}`}
                      />
                    ))}
                </div>
                <span className="font-bold">{item.rating}</span>
                <span className="text-sm text-muted-foreground">({item.reviews} reviews)</span>
              </div>
               <div className="flex flex-wrap gap-2">
                {item.categories.map((category) => (
                  <Badge key={category} variant="outline">{category}</Badge>
                ))}
              </div>
              <div className="pt-4">
                <Link href={`/manga/${item.id}`}>
                    <Button size="lg" className="gap-2 bg-primary hover:bg-primary/80">
                      <>
                        <BookOpen />
                        Read Now
                      </>
                    </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </section>
  );
}
