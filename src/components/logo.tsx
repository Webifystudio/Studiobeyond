import { cn } from '@/lib/utils';
import Link from 'next/link';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/dashboard" className={cn('flex items-center space-x-2', className)}>
      <span className="text-3xl font-bold tracking-tighter bg-gradient-to-r from-primary via-green-300 to-white text-transparent bg-clip-text">
        Vivid
      </span>
    </Link>
  );
}
