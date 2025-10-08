"use client";

import { Bookmark, Clapperboard, Home as HomeIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const navItems = [
  {
    href: "/dashboard",
    label: "Home",
    icon: HomeIcon,
    tooltip: "Dashboard",
  },
  {
    href: "/browse",
    label: "Browse",
    icon: Clapperboard,
    tooltip: "Browse Content",
  },
  {
    href: "/watchlist",
    label: "Watchlist",
    icon: Bookmark,
    tooltip: "My Watchlist",
  },
];

export function MainNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === href;
    return pathname.startsWith(href);
  }

  return (
    <SidebarMenu>
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <SidebarMenuItem key={item.label}>
            <SidebarMenuButton
              asChild
              isActive={isActive(item.href)}
              tooltip={item.tooltip}
              size="lg"
            >
              <Link href={item.href}>
                <Icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
