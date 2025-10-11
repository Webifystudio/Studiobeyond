
'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { getMangas, type Manga } from '@/lib/firebase/mangas';
import { getSubscribersForManga } from '@/lib/firebase/subscriptions';
import Image from 'next/image';

interface MangaSubscriptionInfo extends Manga {
    subscriberCount: number;
}

export default function SubscribersPage() {
    const [mangaSubscriptions, setMangaSubscriptions] = useState<MangaSubscriptionInfo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSubscriptionData = async () => {
            setLoading(true);
            try {
                const mangas = await getMangas();
                const subscriptionInfoPromises = mangas.map(async (manga) => {
                    const subscribers = await getSubscribersForManga(manga.id);
                    return {
                        ...manga,
                        subscriberCount: subscribers.length,
                    };
                });
                
                const results = await Promise.all(subscriptionInfoPromises);
                const sortedResults = results.sort((a, b) => b.subscriberCount - a.subscriberCount);
                setMangaSubscriptions(sortedResults);

            } catch (err) {
                setError('Failed to fetch subscription data.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchSubscriptionData();
    }, []);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Manga Subscribers</CardTitle>
                <CardDescription>
                    A list of your manga and how many users are subscribed to each.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                ) : error ? (
                    <div className="text-center text-destructive">{error}</div>
                ) : mangaSubscriptions.length === 0 ? (
                    <div className="text-center text-muted-foreground py-12">
                        <p>No subscriptions found for any manga.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Manga</TableHead>
                                    <TableHead className="text-right">Subscribers</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {mangaSubscriptions.map((manga) => (
                                    <TableRow key={manga.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Image
                                                    src={manga.coverImageUrl}
                                                    alt={manga.title}
                                                    width={40}
                                                    height={53}
                                                    className="rounded-sm object-cover"
                                                />
                                                <span className="font-medium">{manga.title}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right font-medium">
                                            {manga.subscriberCount}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
