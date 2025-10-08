"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import type { Content } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

interface WatchlistContextType {
  watchlist: Content[];
  addToWatchlist: (item: Content) => void;
  removeFromWatchlist: (itemId: string) => void;
  isInWatchlist: (itemId: string) => boolean;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export const WatchlistProvider = ({ children }: { children: ReactNode }) => {
  const [watchlist, setWatchlist] = useState<Content[]>([]);
  const { toast } = useToast();

  const addToWatchlist = useCallback((item: Content) => {
    setWatchlist((prev) => {
      if (prev.find(i => i.id === item.id)) {
        return prev;
      }
      toast({
        title: "Added to Watchlist",
        description: `"${item.title}" has been added to your watchlist.`,
      });
      return [item, ...prev];
    });
  }, [toast]);

  const removeFromWatchlist = useCallback((itemId: string) => {
    setWatchlist((prev) => {
      const itemToRemove = prev.find(i => i.id === itemId);
      if (itemToRemove) {
        toast({
          title: "Removed from Watchlist",
          description: `"${itemToRemove.title}" has been removed from your watchlist.`,
          variant: "destructive",
        });
      }
      return prev.filter((item) => item.id !== itemId);
    });
  }, [toast]);

  const isInWatchlist = useCallback((itemId: string) => {
    return watchlist.some((item) => item.id === itemId);
  }, [watchlist]);

  return (
    <WatchlistContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => {
  const context = useContext(WatchlistContext);
  if (context === undefined) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return context;
};
