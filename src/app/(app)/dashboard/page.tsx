import React from 'react';
import CategoriesSection from '@/components/categories-section';
import HeroSection from '@/components/hero-section';
import NewReleasesSection from '@/components/new-releases-section';
import ContinueWatchingSection from '@/components/continue-watching-section';
import RecentlyReadSection from '@/components/recently-read-section';
import FeaturedManga from '@/components/featured-manga-section';

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-4 space-y-8">
      <HeroSection />
      <CategoriesSection />
      <NewReleasesSection />
      <ContinueWatchingSection />
      <RecentlyReadSection />
      <FeaturedManga />
    </div>
  );
}
