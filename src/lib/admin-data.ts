
import { BookOpen, FileText, ThumbsUp, Users } from 'lucide-react';

export const statsCards = [
  {
    title: 'Total Manga',
    value: '1,259',
    change: 5.2,
    changePeriod: 'Last Week',
    icon: BookOpen,
    iconBgColor: 'rgba(255, 165, 0, 0.3)',
  },
  {
    title: 'Total Chapters',
    value: '25,893',
    change: 12.5,
    changePeriod: 'Last Month',
    icon: FileText,
    iconBgColor: 'rgba(0, 128, 0, 0.3)',
  },
  {
    title: 'Total Users',
    value: '9,856',
    change: 2.3,
    changePeriod: 'Last Week',
    icon: Users,
    iconBgColor: 'rgba(0, 0, 255, 0.3)',
  },
  {
    title: 'Total Likes',
    value: '4.6M',
    change: 8.1,
    changePeriod: 'Last Month',
    icon: ThumbsUp,
    iconBgColor: 'rgba(255, 0, 255, 0.3)',
  },
];

export const performanceData = [
    { month: 'Jan', mangaUploads: 180, chapterReads: 12000 },
    { month: 'Feb', mangaUploads: 120, chapterReads: 15000 },
    { month: 'Mar', mangaUploads: 200, chapterReads: 10000 },
    { month: 'Apr', mangaUploads: 150, chapterReads: 18000 },
    { month: 'May', mangaUploads: 250, chapterReads: 16000 },
    { month: 'Jun', mangaUploads: 220, chapterReads: 20000 },
    { month: 'Jul', mangaUploads: 300, chapterReads: 25000 },
    { month: 'Aug', mangaUploads: 380, chapterReads: 28000 },
    { month: 'Sep', mangaUploads: 250, chapterReads: 32000 },
    { month: 'Oct', mangaUploads: 280, chapterReads: 22000 },
    { month: 'Nov', mangaUploads: 320, chapterReads: 35000 },
    { month: 'Dec', mangaUploads: 240, chapterReads: 30000 },
];

export const conversionData = {
    total: 65.2,
    thisWeek: 23.5,
    lastWeek: 41.05,
    thisWeekChange: 2.3,
    lastWeekChange: -1.2,
};

export const conversionMapData = [
  { name: 'Canada', position: { top: '25%', left: '20%' } },
  { name: 'Brazil', position: { top: '70%', left: '35%' } },
  { name: 'Russia', position: { top: '20%', left: '60%' } },
  { name: 'China', position: { top: '45%', left: '75%' } },
];

export const pagePathData = [
  { path: 'Solo Leveling', views: 42600, exitRate: 23.5, exitRateChange: 2.5 },
  { path: 'One Piece', views: 25400, exitRate: 64.2, exitRateChange: -1.2 },
];
