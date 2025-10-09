import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Twitter, Instagram, Facebook, Linkedin } from 'lucide-react';

export default function Footer() {
  const backgroundImageUrl = 'https://i.ibb.co/qYNQbj4/images-1.jpg';
  
  return (
    <footer
      className="relative bg-cover bg-center bg-no-repeat text-white"
      style={{ backgroundImage: `url('https://i.ibb.co/qYNQbj43/images-1.jpg')` }}
    >
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left: Logo and Copyright */}
          <div className="text-center md:text-left">
            <Link href="/dashboard" className="text-2xl font-bold tracking-tight">
              Beyond
            </Link>
            <p className="mt-2 text-xs text-gray-400">
              Copyright © {new Date().getFullYear()} <br /> Small change. Big change.
            </p>
          </div>

          {/* Middle: Links */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-center md:text-left">
            <Link href="#" className="hover:text-primary">Home</Link>
            <Link href="#" className="hover:text-primary">How it works</Link>
            <Link href="#" className="hover:text-primary">Our mission</Link>
            <Link href="#" className="hover:text-primary">Contact us</Link>
            <Link href="#" className="hover:text-primary">Privacy policy</Link>
            <Link href="#" className="hover:text-primary">Ecosia</Link>
          </div>

          {/* Right: Contact Button */}
          <div className="flex justify-center md:justify-end">
            <Button className="bg-primary hover:bg-primary/90">CONTACT US</Button>
          </div>
        </div>

        <hr className="my-8 border-gray-700" />

        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-sm text-gray-400 mb-4 md:mb-0">
            Maded by Clix Studio
          </p>
          <div className="flex space-x-4 text-gray-400">
            <a href="#" className="hover:text-primary"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="hover:text-primary"><Instagram className="h-5 w-5" /></a>
            <a href="#" className="hover:text-primary"><Facebook className="h-5 w-5" /></a>
            <a href="#" className="hover:text-primary"><Linkedin className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
