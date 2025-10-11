
'use client';

import { BookOpen, Globe, Users } from 'lucide-react';
import Image from 'next/image';

export default function OurMissionPage() {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: 'Unlimited Access',
      description: 'We believe everyone should have access to the stories they love. Our mission is to provide a comprehensive and accessible library of manga for fans everywhere.'
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Global Community',
      description: 'Manga is a global phenomenon. We aim to connect fans from all corners of the world, creating a vibrant community to share their passion.'
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Supporting Creators',
      description: 'We are committed to supporting the talented authors and artists who bring these incredible worlds to life. We encourage our users to support official releases.'
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter mb-4">Our Mission</h1>
            <p className="text-lg text-muted-foreground mb-8">
              To build the ultimate destination for manga lovers, bridging the gap between creators and fans through a seamless, accessible, and community-driven platform.
            </p>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">{feature.icon}</div>
                  <div>
                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-96 w-full rounded-lg overflow-hidden">
            <Image 
              src="https://i.ibb.co/qYNQbj4/images-1.jpg"
              alt="Manga collage"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
