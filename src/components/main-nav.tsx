"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  {
    href: "/dashboard",
    label: "Home",
  },
  {
    href: "/series",
    label: "Series",
  },
  {
    href: "/movies",
    label: "Movies",
  },
  {
    href: "/genres",
    label: "Genres",
  },
  {
    href: "/community",
    label: "Community",
  },
];

export function MainNav({ className }: { className?: string }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <nav className={cn("flex items-center space-x-6 lg:space-x-8", className)}>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "text-md font-medium transition-colors hover:text-primary relative",
            isActive(item.href) ? "text-primary" : "text-muted-foreground"
          )}
        >
          {item.label}
           {isActive(item.href) && (
             <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-primary"></span>
           )}
        </Link>
      ))}
    </nav>
  );
}
