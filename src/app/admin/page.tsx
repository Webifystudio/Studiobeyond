
'use client';

import React from 'react';
import StatsCard from '@/components/admin/stats-card';
import { BookOpen, FileText, Users, SlidersHorizontal, Tags } from 'lucide-react';
import PerformanceChart from '@/components/admin/performance-chart';
import ConversionsMap from '@/components/admin/conversions-map';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAdminDashboard } from '@/hooks/use-admin-dashboard';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminDashboardPage() {
  const {
    stats,
    performanceData,
    mostViewedMangas,
    conversionMapData,
    loading,
  } = useAdminDashboard();

  const statsCards = [
    { title: 'Total Manga', value: stats.mangaCount, icon: BookOpen },
    { title: 'Total Categories', value: stats.categoryCount, icon: Tags },
    { title: 'Total Users', value: stats.userCount, icon: Users },
    { title: 'Total Sliders', value: stats.sliderCount, icon: SlidersHorizontal },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-8 rounded-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16" />
                <Skeleton className="h-4 w-40 mt-2" />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-3">
            <Skeleton className="h-[350px] w-full" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Skeleton className="h-[350px] w-full" />
          <Skeleton className="h-[350px] w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((card, index) => (
          <StatsCard 
            key={index}
            title={card.title}
            value={card.value.toLocaleString()}
            icon={card.icon}
            iconBgColor={`hsla(${index * 90}, 70%, 50%, 0.3)`}
            change={0}
            changePeriod=""
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-1">
        <PerformanceChart data={performanceData} />
      </div>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ConversionsMap data={conversionMapData} />
        <Card>
          <CardHeader>
            <CardTitle>Most Viewed Manga</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Manga</TableHead>
                    <TableHead className="text-right">Views</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mostViewedMangas.map((manga) => (
                    <TableRow key={manga.id}>
                      <TableCell className="font-medium whitespace-nowrap">{manga.title}</TableCell>
                      <TableCell className="text-right">{(manga.viewCount || 0).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
