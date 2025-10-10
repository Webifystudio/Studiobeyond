
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Home, Compass, ListVideo, Clapperboard, Tv, Settings, LogOut, Film, Search } from '@/components/icons';
import { Button } from './ui/button';

const topMenuItems = [
  { href: '/dashboard', icon: Home, label: 'Overview' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/dashboard?q=', icon: Search, label: 'Search' },
  { href: '/watchlist', icon: ListVideo, label: 'Watchlist' },
  { href: '/coming-soon', icon: Clapperboard, label: 'Coming Soon' },
];

const libraryItems = [
    { href: '/movies', icon: Film, label: 'Movies' },
    { href: '/tv-shows', icon: Tv, label: 'TV Shows' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const hasSearchQuery = searchParams.has('q');

  const isLinkActive = (href: string) => {
    if (href === '/dashboard?q=') {
        return hasSearchQuery;
    }
    if (href === '/dashboard') {
        return pathname === href && !hasSearchQuery;
    }
    return pathname.startsWith(href);
  }

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-border p-4 space-y-6">
      <nav className="flex-1 space-y-4">
        <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">Menu</h3>
            <div className="space-y-1">
                {topMenuItems.map((item) => (
                <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                    'flex items-center gap-3 rounded-md py-2 px-3 text-sm font-medium transition-colors',
                    isLinkActive(item.href)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                </Link>
                ))}
            </div>
        </div>

        <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">Library</h3>
            <div className="space-y-1">
                {libraryItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                    'flex items-center gap-3 rounded-md py-2 px-3 text-sm font-medium transition-colors',
                    pathname === item.href
                        ? 'bg-muted text-primary'
                        : 'text-foreground hover:bg-muted'
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                </Link>
                ))}
            </div>
        </div>
      </nav>
      
      <div className="space-y-1">
          <Link href="#" className="flex items-center gap-3 rounded-md py-2 px-3 text-sm font-medium text-foreground hover:bg-muted">
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </Link>
          <Button variant="ghost" className="w-full justify-start gap-3 px-3 text-sm font-medium">
            <LogOut className="h-5 w-5" />
            <span>Log Out</span>
          </Button>
      </div>
    </aside>
  );
}
