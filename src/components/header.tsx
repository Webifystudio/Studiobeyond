'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, User, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import { PolishedThemeToggle } from '@/components/polished-theme-toggle';

export default function Header() {
  const isMobile = useIsMobile();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, []);

  const toggleSearch = () => {
    if (!isMobile) return;
    setIsSearchOpen(!isSearchOpen);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    }

    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSearchOpen]);
  
  if (isMobile === undefined) {
    return (
        <header className="sticky top-0 z-50 flex h-16 items-center justify-between bg-background/95 px-4 backdrop-blur md:px-6">
            <div className="h-6 w-24 animate-pulse rounded-md bg-muted"></div>
            <div className="flex items-center gap-4">
                <div className="h-10 w-10 animate-pulse rounded-full bg-muted"></div>
                <div className="h-10 w-10 animate-pulse rounded-full bg-muted"></div>
            </div>
        </header>
    )
  }

  return (
    <header ref={headerRef} className="sticky top-0 z-50 flex h-16 items-center justify-between bg-background/95 px-4 backdrop-blur md:px-6">
      <Link href="/dashboard" className="text-xl font-bold tracking-tight text-foreground">
        Beyond
      </Link>

      <div className="flex items-center gap-2">
        {isMobile ? (
          <div ref={searchRef}>
            <Button variant="ghost" size="icon" onClick={toggleSearch}>
              <Search />
              <span className="sr-only">Open search</span>
            </Button>
            {isSearchOpen && (
              <div 
                className="absolute left-0 flex w-full items-center gap-2 border-b bg-background p-2 z-40"
                style={{ top: `${headerHeight}px` }}
              >
                <Search className="text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                  autoFocus
                />
                <Button variant="ghost" size="icon" onClick={toggleSearch}>
                    <X />
                    <span className="sr-only">Close search</span>
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search..." className="pl-10" />
          </div>
        )}
        <PolishedThemeToggle />
        <Button variant="ghost" size="icon">
          <User />
          <span className="sr-only">Profile</span>
        </Button>
      </div>
    </header>
  );
}
