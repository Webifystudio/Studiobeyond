
'use client';

import { useState, useEffect } from 'react';
import { getMangas, type Manga } from '@/lib/firebase/mangas';
import { getCategories } from '@/lib/firebase/categories';
import { getAllUsers } from '@/lib/firebase/users';
import { getSliders } from '@/lib/firebase/sliders';

interface Stats {
  mangaCount: number;
  userCount: number;
  categoryCount: number;
  sliderCount: number;
}

interface PerformanceData {
  month: string;
  mangaUploads: number;
}

export const useAdminDashboard = () => {
  const [stats, setStats] = useState<Stats>({
    mangaCount: 0,
    userCount: 0,
    categoryCount: 0,
    sliderCount: 0,
  });
  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([]);
  const [mostViewedMangas, setMostViewedMangas] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [mangas, categories, users, sliders] = await Promise.all([
          getMangas({ orderBy: 'viewCount', limit: 5 }),
          getCategories(),
          getAllUsers(),
          getSliders(),
        ]);
        
        // Set stats
        setStats({
          mangaCount: mangas.length,
          userCount: users.length,
          categoryCount: categories.length,
          sliderCount: sliders.length,
        });

        // Set most viewed mangas
        setMostViewedMangas(mangas);

        // Process performance data (manga uploads per month)
        const monthlyUploads: { [key: string]: number } = {};
        const allMangas = await getMangas(); // fetch all for performance chart
        
        allMangas.forEach(manga => {
          if (manga.createdAt) {
            const date = manga.createdAt.toDate();
            const month = date.toLocaleString('default', { month: 'short' });
            const year = date.getFullYear();
            const key = `${month} ${year}`;
            monthlyUploads[key] = (monthlyUploads[key] || 0) + 1;
          }
        });
        
        // Get last 12 months for chart
        const last12Months: PerformanceData[] = [];
        const today = new Date();
        for (let i = 11; i >= 0; i--) {
            const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
            const month = d.toLocaleString('default', { month: 'short' });
            const year = d.getFullYear();
            const key = `${month} ${year}`;
            last12Months.push({
                month: month,
                mangaUploads: monthlyUploads[key] || 0,
            });
        }
        setPerformanceData(last12Months);


      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return {
    stats,
    performanceData: performanceData.map(p => ({ ...p, chapterReads: Math.floor(Math.random() * 5000) + 1000 })), // Dummy data for now
    mostViewedMangas,
    conversionMapData: [ // Keeping this static as location data is not available
      { name: 'Canada', position: { top: '25%', left: '20%' } },
      { name: 'Brazil', position: { top: '70%', left: '35%' } },
      { name: 'Russia', position: { top: '20%', left: '60%' } },
      { name: 'China', position: { top: '45%', left: '75%' } },
    ],
    loading,
  };
};
