"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Bookmark, CheckCircle, PlusCircle, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { useWatchlist } from "@/context/watchlist-context";
import type { Content } from "@/lib/data";
import { cn } from "@/lib/utils";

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
    <motion.div
      whileHover="hover"
      className={cn("relative rounded-lg overflow-hidden", className)}
    >
      <Card className="h-full w-full overflow-hidden border-2 border-transparent transition-all duration-300 hover:border-primary hover:shadow-2xl">
        <CardContent className="relative p-0">
          <Image
            src={item.image.url}
            alt={item.title}
            width={400}
            height={600}
            className="h-full w-full object-cover"
            data-ai-hint={item.image.hint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 p-4 text-white">
            <h3 className="font-headline text-lg font-semibold">{item.title}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{item.releaseYear}</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground"></span>
              <span>{item.type}</span>
              <span className="h-1 w-1 rounded-full bg-muted-foreground"></span>
               <div className="flex items-center gap-1">
                 <Star className="h-4 w-4 text-accent fill-accent" />
                 <span>{item.rating}</span>
               </div>
            </div>
          </div>
           <Button
            size="icon"
            variant="ghost"
            onClick={handleWatchlistClick}
            className="absolute top-2 right-2 rounded-full bg-black/50 text-white hover:bg-primary hover:text-white"
            aria-label={onWatchlist ? "Remove from watchlist" : "Add to watchlist"}
           >
            {onWatchlist ? <CheckCircle className="h-5 w-5" /> : <PlusCircle className="h-5 w-5" />}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
