
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Instagram, Linkedin } from 'lucide-react';
import { Youtube, Discord } from '@/components/icons';
import { getSocialLinks, type SocialLinks } from '@/lib/firebase/socials';

export default function Footer() {
  const [socials, setSocials] = useState<SocialLinks | null>(null);

  useEffect(() => {
    const fetchLinks = async () => {
      const links = await getSocialLinks();
      setSocials(links);
    };
    fetchLinks();
  }, []);
  
  return (
    <footer
      className="relative bg-cover bg-center bg-no-repeat text-white"
      style={{ backgroundImage: "url('https://i.ibb.co/xqyphWq9/images-1.jpg')" }}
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
            <Link href="/dashboard" className="hover:text-primary">Home</Link>
            <Link href="/how-it-works" className="hover:text-primary">How it works</Link>
            <Link href="/our-mission" className="hover:text-primary">Our mission</Link>
            <Link href="/contact-us" className="hover:text-primary">Contact us</Link>
            <Link href="/privacy-policy" className="hover:text-primary">Privacy policy</Link>
            <Link href="/ecosia" className="hover:text-primary">Ecosia</Link>
          </div>

          {/* Right: Contact Button */}
          <div className="flex justify-center md:justify-end">
             <Link href="/contact-us">
                <Button className="bg-primary hover:bg-primary/90">CONTACT US</Button>
            </Link>
          </div>
        </div>

        <hr className="my-8 border-gray-700" />

        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-sm text-gray-400 mb-4 md:mb-0">
            Maded by Clix Studio
          </p>
          <div className="flex space-x-4 text-gray-400">
            {socials?.youtube && <a href={socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-primary"><Youtube className="h-5 w-5" /></a>}
            {socials?.instagram && <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary"><Instagram className="h-5 w-5" /></a>}
            {socials?.discord && <a href={socials.discord} target="_blank" rel="noopener noreferrer" className="hover:text-primary"><Discord className="h-5 w-5" /></a>}
            {socials?.linkedin && <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary"><Linkedin className="h-5 w-5" /></a>}
          </div>
        </div>
      </div>
    </footer>
  );
}

    