
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, User, X, Moon, Sun } from '@/components/icons';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
import { PolishedThemeToggle } from '@/components/polished-theme-toggle';
import { useUserAuth } from '@/context/auth-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useRouter, useSearchParams } from 'next/navigation';

export default function Header() {
  const isMobile = useIsMobile();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const { user, signOut } = useUserAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');

  useEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, []);

  const toggleSearch = () => {
    if (!isMobile) return;
    setIsSearchOpen(!isSearchOpen);
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const trimmedQuery = searchQuery.trim();
      if (trimmedQuery) {
        router.push(`/dashboard?q=${encodeURIComponent(trimmedQuery)}`);
      } else {
        router.push('/dashboard');
      }
      if(isMobile) setIsSearchOpen(false);
    }
  };
  
  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);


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
  
  const getInitials = (email: string | null | undefined) => {
    if (!email) return 'U';
    return email.substring(0, 1).toUpperCase();
  }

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
                  placeholder="Search manga..."
                  className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearch}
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
            <Input 
              placeholder="Search manga..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
            />
          </div>
        )}
        <PolishedThemeToggle />
        {user ? (
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                   <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} />
                  <AvatarFallback>{getInitials(user?.email)}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.displayName || user.email?.split('@')[0]}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={signOut}>
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button variant="ghost" size="icon" onClick={() => router.push('/login')}>
            <User />
            <span className="sr-only">Login</span>
          </Button>
        )}
      </div>
    </header>
  );
}
