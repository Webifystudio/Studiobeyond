"use client";

import Link from "next/link";
import { useWatchlist } from "@/context/watchlist-context";
import { ContentCard } from "./content-card";
import { Button } from "./ui/button";

export function WatchlistContent() {
  const { watchlist } = useWatchlist();

  if (watchlist.length === 0) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 text-center">
        <h3 className="text-2xl font-semibold font-headline">Your Watchlist is Empty</h3>
        <p className="mt-2 text-muted-foreground">
          Browse content and add your favorites to see them here.
        </p>
        <Button asChild className="mt-6">
          <Link href="/browse">Start Browsing</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {watchlist.map(item => (
        <ContentCard key={item.id} item={item} />
      ))}
    </div>
  );
}
