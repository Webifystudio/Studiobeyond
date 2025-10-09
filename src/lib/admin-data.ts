
import { DollarSign, ShoppingBag, ShoppingCart, Users } from 'lucide-react';

export const statsCards = [
  {
    title: 'Total Revenue',
    value: '$6,659',
    change: 2.35,
    changePeriod: 'Last Week',
    icon: DollarSign,
    iconBgColor: 'rgba(255, 165, 0, 0.3)',
  },
  {
    title: 'Total Products',
    value: '893',
    change: -0.7,
    changePeriod: 'Last Month',
    icon: ShoppingBag,
    iconBgColor: 'rgba(0, 128, 0, 0.3)',
  },
  {
    title: 'Total Orders',
    value: '9,856',
    change: 2.3,
    changePeriod: 'Last Week',
    icon: ShoppingCart,
    iconBgColor: 'rgba(255, 0, 255, 0.3)',
  },
  {
    title: 'Total Customers',
    value: '4.6k',
    change: -12.6,
    changePeriod: 'Last Month',
    icon: Users,
    iconBgColor: 'rgba(0, 0, 255, 0.3)',
  },
];

export const performanceData = [
    { month: 'Jan', pageView: 18000, clicks: 12000 },
    { month: 'Feb', pageView: 12000, clicks: 15000 },
    { month: 'Mar', pageView: 20000, clicks: 10000 },
    { month: 'Apr', pageView: 15000, clicks: 18000 },
    { month: 'May', pageView: 25000, clicks: 16000 },
    { month: 'Jun', pageView: 22000, clicks: 20000 },
    { month: 'Jul', pageView: 30000, clicks: 25000 },
    { month: 'Aug', pageView: 38000, clicks: 28000 },
    { month: 'Sep', pageView: 25000, clicks: 32000 },
    { month: 'Oct', pageView: 28000, clicks: 22000 },
    { month: 'Nov', pageView: 32000, clicks: 35000 },
    { month: 'Dec', pageView: 24000, clicks: 30000 },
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
  { path: 'larkon/ecommerce.html', views: 426, exitRate: 2.3, exitRateChange: -0.5 },
  { path: 'larkon/dashboard.html', views: 254, exitRate: 64.2, exitRateChange: 1.2 },
];
