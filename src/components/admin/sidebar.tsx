
'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useAdminAuth } from '@/context/admin-auth-context';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Leaf, LayoutDashboard, ShoppingBag, Receipt, Users, User, HelpCircle, Settings, LogOut, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';


const menuItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/admin' },
  { 
    icon: ShoppingBag, 
    label: 'Product',
    subItems: [
        { label: 'All Products', href: '/admin/products' },
        { label: 'Add Product', href: '/admin/products/new' },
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

export default function AdminSidebar() {
  const { signOut, user } = useAdminAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const pathname = usePathname();

  const handleSignOut = async () => {
    setIsSigningOut(true);
    await signOut();
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-border p-4">
      <div className="flex items-center gap-2 mb-8">
        <Leaf className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold">Shoplytic</h1>
      </div>

      <nav className="flex-1 space-y-2">
        <Accordion type="multiple" className="w-full" defaultValue={['item-0', 'item-1', 'item-2', 'item-3', 'item-4', 'item-5']}>
            {menuItems.map((item, index) =>
            item.subItems ? (
              <AccordionItem value={`item-${index}`} key={index} className="border-b-0">
                <AccordionTrigger className={cn("w-full flex justify-between items-center py-2 px-3 rounded-md text-sm font-medium hover:bg-muted hover:no-underline", {
                  'bg-muted': item.subItems.some(sub => pathname.startsWith(sub.href))
                })}>
                   <div className="flex items-center gap-3">
                     <item.icon className="h-5 w-5" />
                     <span>{item.label}</span>
                   </div>
                </AccordionTrigger>
                <AccordionContent className="pl-8 space-y-1 mt-1">
                  {item.subItems.map((subItem, subIndex) => (
                    <Link
                      key={subIndex}
                      href={subItem.href}
                      className={cn(
                        "block py-2 px-3 rounded-md text-sm font-medium",
                        pathname === subItem.href ? "bg-muted text-primary" : "text-muted-foreground hover:bg-muted/50"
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
                      "flex items-center gap-3 rounded-md py-2 px-3 text-sm font-medium",
                      pathname === item.href ? "bg-muted text-primary" : "text-foreground hover:bg-muted"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
            )
          )}
        </Accordion>
      </nav>

      <div className="space-y-2">
        {bottomMenuItems.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className={cn(
                "flex items-center gap-3 rounded-md py-2 px-3 text-sm font-medium",
                pathname === item.href ? "bg-muted text-primary" : "text-foreground hover:bg-muted"
            )}
            >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}
        <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 px-3 text-sm font-medium"
            onClick={handleSignOut}
            loading={isSigningOut}
        >
            <LogOut className="h-5 w-5" />
            <span>Log Out</span>
        </Button>
      </div>
    </aside>
  );
}
