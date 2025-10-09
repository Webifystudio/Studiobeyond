
'use client';
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ConversionsMapProps {
    data: { name: string; position: { top: string; left: string } }[];
}

export default function ConversionsMap({ data }: ConversionsMapProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Users by Country</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="relative h-[250px] w-full">
                <img src="https://i.ibb.co/sKFNzW5/world-map.png" alt="World map" className="h-full w-full object-contain" />
                {data.map((country, index) => (
                    <div key={index} className="absolute" style={{ top: country.position.top, left: country.position.left }}>
                        <div className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse" />
                        <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs text-foreground whitespace-nowrap">{country.name}</span>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
  );
}
