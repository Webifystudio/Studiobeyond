
'use client';

import React from 'react';
import StatsCard from '@/components/admin/stats-card';
import { performanceData, conversionData, statsCards, conversionMapData, pagePathData } from '@/lib/admin-data';
import PerformanceChart from '@/components/admin/performance-chart';
import ConversionsChart from '@/components/admin/conversions-chart';
import ConversionsMap from '@/components/admin/conversions-map';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowUp, ArrowDown } from 'lucide-react';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((card, index) => (
          <StatsCard key={index} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PerformanceChart data={performanceData} />
        </div>
        <div>
          <ConversionsChart data={conversionData} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ConversionsMap data={conversionMapData} />
        <Card>
          <CardHeader>
            <CardTitle>User Activity</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Most Read Manga</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Read Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pagePathData.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium whitespace-nowrap">{row.path}</TableCell>
                      <TableCell>{row.views}</TableCell>
                      <TableCell>
                        <Badge variant={row.exitRateChange > 0 ? 'default' : 'destructive'} className="flex items-center gap-1 w-fit">
                          {row.exitRateChange > 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                          {Math.abs(row.exitRate)}%
                        </Badge>
                      </TableCell>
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

