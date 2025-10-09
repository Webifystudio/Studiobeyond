
'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ConversionsChartProps {
  data: {
    total: number;
    thisWeek: number;
    lastWeek: number;
    thisWeekChange: number;
    lastWeekChange: number;
  };
}

const RADIAN = Math.PI / 180;

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }: any) => {
    return (
        <text x={cx} y={cy} fill="white" textAnchor="middle" dominantBaseline="central">
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    );
};

export default function ConversionsChart({ data }: ConversionsChartProps) {
    const pieData = [
        { name: 'Returning Customer', value: data.total },
        { name: 'Remaining', value: 100 - data.total },
    ];

    const colors = ['hsl(var(--primary))', 'hsl(var(--card))'];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Conversions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[180px] w-full relative">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                innerRadius={60}
                startAngle={180}
                endAngle={-180}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} stroke={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [name, `${value}%`]}
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
           <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold">{data.total}%</span>
              <span className="text-sm text-muted-foreground">Returning Customer</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-sm text-muted-foreground">This Week</p>
            <p className="text-lg font-bold">{data.thisWeek.toLocaleString()}k</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Last Week</p>
            <p className="text-lg font-bold">{data.lastWeek.toLocaleString()}k</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

