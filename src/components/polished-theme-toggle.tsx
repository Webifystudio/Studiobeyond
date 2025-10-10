
'use client';

import * as React from 'react';
import { useTheme } from '@/components/theme-provider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';
import { Sun, Moon } from '@/components/icons';

export function PolishedThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <Skeleton className="h-10 w-10 rounded-full" />
  }

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const effectiveTheme = theme === 'system' 
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : theme;

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme}>
      <div className="relative flex h-6 w-6 items-center justify-center">
        <Sun
          className={cn(
            'absolute transform transition-all duration-500 ease-in-out h-5 w-5',
            effectiveTheme === 'light'
              ? 'rotate-0 scale-100 opacity-100'
              : 'rotate-90 scale-0 opacity-0'
          )}
        />
        <Moon
          className={cn(
            'absolute transform transition-all duration-500 ease-in-out h-5 w-5',
            effectiveTheme === 'dark'
              ? 'rotate-0 scale-100 opacity-100'
              : '-rotate-90 scale-0 opacity-0'
          )}
        />
      </div>
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
