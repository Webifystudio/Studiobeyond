'use client';
import React from 'react';
import Link from 'next/link';
import { useAdminAuth } from '@/context/admin-auth-context';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Leaf, LayoutDashboard, SlidersHorizontal, Receipt, Users, User, HelpCircle, Settings, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';


const menuItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/admin' },
  { 
    icon: SlidersHorizontal, 
    label: 'Slider',
    subItems: [
        { label: 'Sliders', href: '/admin/sliders' },
        { label: 'Add Slider', href: '/admin/sliders/new' },
    ]
  },
  { 
    icon: Receipt, 
    label: 'Orders',
    subItems: [
        { label: 'All Orders', href: '/admin/orders' },
        { label: 'Pending', href: '/admin/orders/pending' },
    ]
  },
  { icon: Receipt, label: 'Invoice', href: '/admin/invoice' },
  { 
    icon: Users, 
    label: 'Roles',
    subItems: [
        { label: 'All Roles', href: '/admin/roles' },
        { label: 'Add Role', href: '/admin/roles/new' },
    ]
  },
  { 
      icon: User, 
      label: 'Customer',
      subItems: [
        { label: 'All Customers', href: '/admin/customers' },
        { label: 'Add Customer', href: '/admin/customers/new' },
    ]
  },
];

const bottomMenuItems = [
  { icon: HelpCircle, label: 'Help Desk', href: '/admin/help' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

export default function AdminSidebar({ className }: { className?: string }) {
  const { signOut } = useAdminAuth();
  const pathname = usePathname();

  const handleSignOut = async () => {
    await signOut();
  };

  const defaultOpen = menuItems
    .map((item, index) => (item.subItems?.some(sub => pathname.startsWith(sub.href)) ? `item-${index}` : null))
    .filter(Boolean) as string[];

  return (
    <div className={cn("flex flex-col h-full", className)}>
      <div className="flex items-center gap-2 mb-8 px-4 pt-4">
        <Leaf className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold">Beyond Admin</h1>
      </div>

      <nav className="flex-1 space-y-1 px-2">
        <Accordion type="multiple" className="w-full space-y-1" defaultValue={defaultOpen}>
            {menuItems.map((item, index) =>
            item.subItems ? (
              <AccordionItem value={`item-${index}`} key={index} className="border-b-0">
                <AccordionTrigger 
                  className={cn("w-full flex justify-between items-center py-2 px-3 rounded-md text-sm font-medium hover:bg-muted hover:no-underline transition-colors", {
                    'bg-muted text-foreground': item.subItems.some(sub => pathname.startsWith(sub.href))
                  })}
                >
                   <div className="flex items-center gap-3">
                     <item.icon className="h-5 w-5" />
                     <span>{item.label}</span>
                   </div>
                </AccordionTrigger>
                <AccordionContent className="pl-8 pt-1 pb-0 space-y-1">
                  {item.subItems.map((subItem, subIndex) => (
                    <Link
                      key={subIndex}
                      href={subItem.href}
                      className={cn(
                        "block py-2 px-3 rounded-md text-sm font-medium transition-colors",
                        pathname === subItem.href ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ) : (
                 <Link
                    key={index}
                    href={item.href!}
                    className={cn(
                      "flex items-center gap-3 rounded-md py-2 px-3 text-sm font-medium transition-colors",
                      pathname === item.href ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
            )
          )}
        </Accordion>
      </nav>

      <div className="space-y-1 mt-auto p-2">
        {bottomMenuItems.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className={cn(
                "flex items-center gap-3 rounded-md py-2 px-3 text-sm font-medium transition-colors",
                pathname === item.href ? "bg-muted text-primary" : "text-foreground hover:bg-muted"
            )}
            >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}
        <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 px-3 text-sm font-medium text-foreground hover:bg-muted"
            onClick={handleSignOut}
        >
            <LogOut className="h-5 w-5" />
            <span>Log Out</span>
        </Button>
      </div>
    </div>
  );
}
