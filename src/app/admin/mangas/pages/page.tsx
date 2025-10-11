
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { getMangas, type Manga } from '@/lib/firebase/mangas';
import { FileImage, Search } from 'lucide-react';
import { format } from 'date-fns';
import { useAdminAuth } from '@/context/admin-auth-context';
import { useRouter } from 'next/navigation';

export default function MangaPagesListPage() {
  const { hasPermission } = useAdminAuth();
  const router = useRouter();
  
  if (!hasPermission('canManageMangas')) {
    router.replace('/admin');
    return null;
  }
  
  const [mangas, setMangas] = useState<Manga[]>([]);
  const [filteredMangas, setFilteredMangas] = useState<Manga[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchMangas = async () => {
      try {
        setLoading(true);
        const mangaData = await getMangas();
        setMangas(mangaData);
        setFilteredMangas(mangaData);
      } catch (err) {
        setError('Failed to fetch mangas.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMangas();
  }, []);

  useEffect(() => {
    const results = mangas.filter(manga =>
      manga.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMangas(results);
  }, [searchTerm, mangas]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manga Chapter Management</CardTitle>
        <CardDescription>Select a manga to add or edit its chapters and pages.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search for a manga..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : error ? (
          <div className="text-center text-destructive">{error}</div>
        ) : filteredMangas.length === 0 ? (
          <div className="text-center text-muted-foreground py-12">
            <p>No mangas found{searchTerm && ' for your search'}.</p>
            {!searchTerm && (
                 <Link href="/admin/mangas/new" className="mt-2 inline-block">
                    <Button>Add the first manga</Button>
                </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cover</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Date Added</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMangas.map((manga) => (
                  <TableRow key={manga.id}>
                    <TableCell>
                      <Image
                        src={manga.coverImageUrl}
                        alt={manga.title}
                        width={60}
                        height={80}
                        className="rounded-md object-cover"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{manga.title}</TableCell>
                    <TableCell>
                      {manga.createdAt ? format(manga.createdAt.toDate(), 'PPP') : 'N/A'}
                    </TableCell>
                    <TableCell>
                      <Link href={`/admin/mangas/pages/${manga.id}`}>
                        <Button variant="outline" size="sm">
                          <FileImage className="mr-2 h-4 w-4" />
                          Manage Pages
                        </Button>
                      </Link>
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
