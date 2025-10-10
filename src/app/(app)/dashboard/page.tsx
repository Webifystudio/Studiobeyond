
'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import CategoriesSection from '@/components/categories-section';
import HeroSection from '@/components/hero-section';
import NewReleasesSection from '@/components/new-releases-section';
import ContinueWatchingSection from '@/components/continue-watching-section';
import RecentlyReadSection from '@/components/recently-read-section';
import FeaturedManga from '@/components/featured-manga-section';
import SearchPage from '../search/page';

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q');

  if (searchQuery) {
    return <SearchPage />;
  }

  return (
    <div className="space-y-8">
      <HeroSection />
      <CategoriesSection />
      <NewReleasesSection />
      <ContinueWatchingSection />
      <RecentlyReadSection />
      <FeaturedManga />
    </div>
  );
}
