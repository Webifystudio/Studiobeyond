'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  const handleGoHome = () => {
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
          <div className="relative h-96 md:h-full w-full">
             <div 
              className="absolute inset-0 bg-cover bg-center rounded-lg"
              style={{backgroundImage: "url('https://i.ibb.co/L9Ttd91/anime-style-sky-background.jpg')"}}
             ></div>
            <Image
              src="https://i.ibb.co/Y4BkgwfY/5d18061c-289e-4102-bf50-b453b552312d-removalai-preview-1.png"
              alt="Anime character"
              fill
              className="object-contain"
            />
          </div>

          <div className="text-center md:text-left">
            <h1 className="text-8xl md:text-9xl font-extrabold text-primary tracking-tighter">404</h1>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">PAGE NOT FOUND</h2>
            <p className="mt-4 text-muted-foreground">
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Button onClick={handleGoHome} className="mt-8">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Homepage
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
