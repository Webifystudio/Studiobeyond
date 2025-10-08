"use client";

import Image from "next/image";
import { CheckCircle, PlusCircle, Star, Play, MoreVertical } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { useWatchlist } from "@/context/watchlist-context";
import type { Content } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface ContentCardProps {
  item: Content;
  className?: string;
}

export function ContentCard({ item, className }: ContentCardProps) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const onWatchlist = isInWatchlist(item.id);

  const handleWatchlistClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (onWatchlist) {
      removeFromWatchlist(item.id);
    } else {
      addToWatchlist(item);
    }
  };

  return (
    <div className={cn("relative rounded-lg group", className)}>
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg">
        <Image
          src={item.image.url}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={item.image.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Badge variant="secondary" className="text-xs backdrop-blur-sm bg-black/50">HD</Badge>
            <Badge variant="secondary" className="text-xs backdrop-blur-sm bg-black/50">Sub</Badge>
        </div>
      </div>
      <div className="mt-2 text-foreground">
        <h3 className="font-semibold text-sm truncate">{item.title}</h3>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 text-primary fill-primary" />
            <span>{item.rating}</span>
          </div>
           <span className="h-1 w-1 rounded-full bg-muted-foreground"></span>
           <span>{item.type === 'Movie' ? 'Movie' : `${item.episodes ?? 12} Ep`}</span>
        </div>
      </div>
    </div>
  );
}


export function TrendingCard({ item, rank }: { item: Content, rank: number }) {
  return (
    <div className="group relative overflow-hidden rounded-lg">
      <div className="aspect-[16/9] w-full overflow-hidden rounded-lg">
        <Image
          src={item.image.url}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={item.image.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
      </div>
      <div className="absolute bottom-4 left-4 text-white">
        <h3 className="font-bold text-lg drop-shadow-md">{item.title}</h3>
        <div className="flex items-center gap-2 text-xs">
          <Star className="h-3 w-3 text-primary fill-primary" />
          <span>{item.rating}</span>
          <span className="h-1 w-1 rounded-full bg-gray-400"></span>
          <span>{item.views?.toLocaleString() ?? 0} Views</span>
        </div>
      </div>
      <div className="absolute bottom-0 -left-2 text-[100px] font-black text-white/20" style={{lineHeight: 1}}>
          {rank}
      </div>
    </div>
  );
}


export function ContinueWatchingCard({ item, progress }: { item: Content, progress: number }) {
  return (
     <div className="group relative overflow-hidden rounded-lg bg-card">
       <div className="aspect-[16/9] w-full overflow-hidden rounded-t-lg">
        <Image
          src={item.image.url}
          alt={item.title}
          fill
          className="object-cover"
          data-ai-hint={item.image.hint}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="icon" variant="ghost" className="text-white hover:bg-primary/80 rounded-full h-12 w-12">
                <Play className="h-6 w-6 fill-white" />
            </Button>
        </div>
       </div>
       <div className="p-3">
          <h3 className="font-semibold text-sm truncate">{item.title}</h3>
          <p className="text-xs text-muted-foreground mt-1">Episode {Math.floor(Math.random() * 10) + 1}</p>
          <Progress value={progress} className="mt-2 h-1.5" />
       </div>
     </div>
  );
}
