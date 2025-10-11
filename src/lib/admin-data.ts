
import { BookOpen, FileText, ThumbsUp, Users } from 'lucide-react';

// This data is now considered fallback/static and is mostly superseded by hooks
export const statsCards = [
  {
    title: 'Total Manga',
    value: '0',
    change: 0,
    changePeriod: 'Last Week',
    icon: BookOpen,
    iconBgColor: 'rgba(255, 165, 0, 0.3)',
  },
  {
    title: 'Total Chapters',
    value: '0',
    change: 0,
    changePeriod: 'Last Month',
    icon: FileText,
    iconBgColor: 'rgba(0, 128, 0, 0.3)',
  },
  {
    title: 'Total Users',
    value: '0',
    change: 0,
    changePeriod: 'Last Week',
    icon: Users,
    iconBgColor: 'rgba(0, 0, 255, 0.3)',
  },
  {
    title: 'Total Likes',
    value: '0',
    change: 0,
    changePeriod: 'Last Month',
    icon: ThumbsUp,
    iconBgColor: 'rgba(255, 0, 255, 0.3)',
  },
];

export const performanceData = [
    { month: 'Jan', mangaUploads: 0, chapterReads: 0 },
    { month: 'Feb', mangaUploads: 0, chapterReads: 0 },
    { month: 'Mar', mangaUploads: 0, chapterReads: 0 },
    { month: 'Apr', mangaUploads: 0, chapterReads: 0 },
    { month: 'May', mangaUploads: 0, chapterReads: 0 },
    { month: 'Jun', mangaUploads: 0, chapterReads: 0 },
    { month: 'Jul', mangaUploads: 0, chapterReads: 0 },
    { month: 'Aug', mangaUploads: 0, chapterReads: 0 },
    { month: 'Sep', mangaUploads: 0, chapterReads: 0 },
    { month: 'Oct', mangaUploads: 0, chapterReads: 0 },
    { month: 'Nov', mangaUploads: 0, chapterReads: 0 },
    { month: 'Dec', mangaUploads: 0, chapterReads: 0 },
];

export const conversionData = {
    total: 0,
    thisWeek: 0,
    lastWeek: 0,
    thisWeekChange: 0,
    lastWeekChange: 0,
};

export const conversionMapData = [
  { name: 'Canada', position: { top: '25%', left: '20%' } },
  { name: 'Brazil', position: { top: '70%', left: '35%' } },
  { name: 'Russia', position: { top: '20%', left: '60%' } },
  { name: 'China', position: { top: '45%', left: '75%' } },
];

export const pagePathData = [];
