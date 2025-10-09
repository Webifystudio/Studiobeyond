
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUp, ArrowDown } from 'lucide-react';
import Link from 'next/link';

interface StatsCardProps {
  title: string;
  value: string;
  change: number;
  changePeriod: string;
  icon: React.ElementType;
  iconBgColor: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, changePeriod, icon: Icon, iconBgColor }) => {
  const isPositive = change >= 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={`flex items-center justify-center h-8 w-8 rounded-full`} style={{backgroundColor: iconBgColor}}>
          <Icon className="h-4 w-4 text-primary-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center text-xs text-muted-foreground">
            <span className={`flex items-center mr-2 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {isPositive ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                {Math.abs(change)}%
            </span>
            <span>{changePeriod}</span>
        </div>
        <Link href="#" className="text-xs text-primary font-medium mt-2 block">View more</Link>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
