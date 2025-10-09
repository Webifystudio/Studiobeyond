
'use client';
import React from 'react';
import { Search, Bell, Plus, Settings, User, Menu } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAdminAuth } from '@/context/admin-auth-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import MobileSidebar from './mobile-sidebar';

export default function AdminHeader() {
  const { user } = useAdminAuth();
  
  const getInitials = (email: string | null | undefined) => {
    if (!email) return 'A';
    return email.substring(0, 2).toUpperCase();
  }

  return (
    <header className="flex h-16 items-center justify-between p-4 border-b border-border bg-card">
      <div className="flex items-center gap-4">
        <MobileSidebar />
        <div className="hidden md:block">
            <h2 className="text-xl font-bold">Hi, {user?.email?.split('@')[0] || 'Oripio'}! Welcome back.</h2>
            <p className="text-muted-foreground text-sm">Manage inventory, analyze data, and track orders with ease.</p>
        </div>
      </div>
      <div className="flex items-center gap-2 md:gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search product..." className="pl-10 bg-background" />
        </div>
        <Button variant="ghost" size="icon" className="hidden md:inline-flex">
          <Bell className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="hidden md:inline-flex">
          <Plus className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="hidden md:inline-flex">
          <Settings className="h-5 w-5" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10">
                <AvatarImage src="https://i.ibb.co/6bs0hNq/7559201.png" alt="Admin" />
                <AvatarFallback>{getInitials(user?.email)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.email?.split('@')[0] || 'Oripio'}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user?.email || 'admin@example.com'}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {/* The sign out is handled by the sidebar button, can be added here as well if needed */}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
