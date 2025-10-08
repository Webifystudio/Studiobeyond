import { cn } from '@/lib/utils';
import Link from 'next/link';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/dashboard" className={cn('flex items-center space-x-2', className)}>
      <span className="text-2xl font-bold tracking-tighter text-foreground">
        Vivid
      </span>
    </Link>
  );
}
