"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle, PlusCircle, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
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
      className={cn("relative rounded-lg overflow-hidden group", className)}
    >
        <Image
          src={item.image.url}
          alt={item.title}
          width={400}
          height={600}
          className="h-full w-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={item.image.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 left-0 p-3 text-white opacity-0 group-hover:opacity-100 transition-opacity">
          <h3 className="font-semibold text-md">{item.title}</h3>
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <span>{item.releaseYear}</span>
            <span className="h-1 w-1 rounded-full bg-gray-400"></span>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 text-primary fill-primary" />
              <span>{item.rating}</span>
            </div>
          </div>
        </div>
         <Button
          size="icon"
          variant="ghost"
          onClick={handleWatchlistClick}
          className="absolute top-2 right-2 rounded-full bg-black/50 text-white hover:bg-primary hover:text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label={onWatchlist ? "Remove from watchlist" : "Add to watchlist"}
         >
          {onWatchlist ? <CheckCircle className="h-5 w-5" /> : <PlusCircle className="h-5 w-5" />}
        </Button>
    </motion.div>
  );
}
