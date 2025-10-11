
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Library, Bell } from 'lucide-react';

export default function HowItWorksPage() {
  const steps = [
    {
      icon: <Search className="h-10 w-10 text-primary" />,
      title: 'Discover & Search',
      description: 'Explore our vast library of manga. Use our powerful search and filter tools to find your next favorite series, from trending hits to hidden gems.'
    },
    {
      icon: <Library className="h-10 w-10 text-primary" />,
      title: 'Read Anywhere',
      description: 'Enjoy a seamless reading experience on any device. Our reader is optimized for both vertical scrolling and horizontal page-turning to suit your preference.'
    },
    {
      icon: <Bell className="h-10 w-10 text-primary" />,
      title: 'Stay Updated',
      description: 'Subscribe to your favorite manga series and receive instant email notifications the moment a new chapter is released. Never miss an update again!'
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center mb-4 tracking-tighter">How It Works</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Getting started with Beyond Manga is easy. Follow these simple steps to dive into a world of incredible stories.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                  {step.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="mb-2">{step.title}</CardTitle>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
