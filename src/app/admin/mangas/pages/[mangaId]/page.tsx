
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getManga, updateManga, type Manga } from '@/lib/firebase/mangas';
import { getChaptersForManga, addChapter, type Chapter } from '@/lib/firebase/chapters';
import { PlusCircle, FileImage, BookOpen } from 'lucide-react';
import Image from 'next/image';
import { format } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import UploadChapterDialog from '@/components/admin/upload-chapter-dialog';
import { useAdminAuth } from '@/context/admin-auth-context';

export default function ManageMangaPages() {
  const { hasPermission } = useAdminAuth();
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();

  if (!hasPermission('canManageMangas')) {
    router.replace('/admin');
    return null;
  }

  const mangaId = params.mangaId as string;

  const [manga, setManga] = useState<Manga | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddChapterOpen, setIsAddChapterOpen] = useState(false);
  const [newChapterNumber, setNewChapterNumber] = useState('');
  const [isCreatingChapter, setIsCreatingChapter] = useState(false);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);

  const fetchMangaAndChapters = useCallback(async () => {
    if (!mangaId) return;
    setLoading(true);
    try {
      const [mangaData, chaptersData] = await Promise.all([
        getManga(mangaId),
        getChaptersForManga(mangaId),
      ]);

      if (!mangaData) {
        toast({ variant: 'destructive', title: 'Error', description: 'Manga not found.' });
        router.push('/admin/mangas/pages');
        return;
      }

      setManga(mangaData);
      setChapters(chaptersData);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch manga details.' });
    } finally {
      setLoading(false);
    }
  }, [mangaId, router, toast]);

  useEffect(() => {
    fetchMangaAndChapters();
  }, [fetchMangaAndChapters]);

  const handleAddChapter = async () => {
    if (!newChapterNumber.trim()) {
      toast({ variant: 'destructive', title: 'Error', description: 'Chapter number cannot be empty.' });
      return;
    }
    setIsCreatingChapter(true);
    try {
      await addChapter(mangaId, { name: newChapterNumber });
      toast({ title: 'Success', description: `Chapter "${newChapterNumber}" has been created.` });
      setNewChapterNumber('');
      setIsAddChapterOpen(false);
      await fetchMangaAndChapters(); // Refresh chapters
    } catch (error) {
      console.error('Error adding chapter:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not create the chapter.' });
    } finally {
      setIsCreatingChapter(false);
    }
  };

  const handleHorizontalReadingToggle = async (checked: boolean) => {
    if (!manga) return;

    try {
      await updateManga(manga.id, { horizontalReadingEnabled: checked });
      setManga(prev => prev ? { ...prev, horizontalReadingEnabled: checked } : null);
      toast({
        title: 'Setting Updated',
        description: `Horizontal reading has been ${checked ? 'enabled' : 'disabled'}.`
      });
    } catch (error) {
      console.error('Error updating horizontal reading setting:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update setting.'
      });
    }
  };

  const openUploadDialog = (chapter: Chapter) => {
    setSelectedChapter(chapter);
    setIsUploadDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Manage Chapters & Settings</CardTitle>
          <CardDescription>Add, view, and manage chapters and pages for the selected manga.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex gap-6">
              <Skeleton className="h-48 w-32 rounded-md" />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ) : manga ? (
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-32 flex-shrink-0">
                  <Image
                    src={manga.coverImageUrl}
                    alt={manga.title}
                    width={128}
                    height={192}
                    className="rounded-md object-cover"
                  />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold">{manga.title}</h2>
                <p className="text-sm text-muted-foreground">by {manga.author}</p>
                <p className="mt-2 text-sm">{manga.description}</p>
                <div className="mt-4 flex items-center space-x-2">
                  <Switch
                    id="horizontal-reading"
                    checked={manga.horizontalReadingEnabled || false}
                    onCheckedChange={handleHorizontalReadingToggle}
                  />
                  <Label htmlFor="horizontal-reading">Allow Horizontal Reading</Label>
                </div>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Chapters</CardTitle>
            <CardDescription>
              {chapters.length > 0 ? `Found ${chapters.length} chapter(s).` : 'No chapters found.'}
            </CardDescription>
          </div>
          <Button onClick={() => setIsAddChapterOpen(true)}>
            <PlusCircle className="mr-2" />
            Add Chapter
          </Button>
        </CardHeader>
        <CardContent>
           {loading ? (
                <div className="space-y-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
            ) : chapters.length > 0 ? (
                <div className="space-y-2">
                {chapters.map((chapter) => (
                    <div key={chapter.id} className="flex items-center justify-between rounded-md border p-3">
                    <div>
                        <p className="font-medium">Chapter {chapter.name}</p>
                        <p className="text-sm text-muted-foreground">
                        {chapter.imageUrls.length} page(s) | Created on {format(chapter.createdAt.toDate(), 'PPP')}
                        </p>
                    </div>
                    <div className="flex gap-2">
                         <Button variant="secondary" size="sm" disabled>
                            <BookOpen className="mr-2 h-4 w-4" /> View
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => openUploadDialog(chapter)}>
                            <FileImage className="mr-2 h-4 w-4" /> Add Pages
                        </Button>
                    </div>
                    </div>
                ))}
                </div>
            ) : (
                <div className="text-center py-10 text-muted-foreground">
                    <p>No chapters have been added to this manga yet.</p>
                    <Button variant="link" onClick={() => setIsAddChapterOpen(true)}>
                        Create the first chapter
                    </Button>
                </div>
           )}
        </CardContent>
      </Card>

      {/* Add Chapter Dialog */}
      <Dialog open={isAddChapterOpen} onOpenChange={setIsAddChapterOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Chapter</DialogTitle>
            <DialogDescription>
              Enter the number for the new chapter (e.g., "1", "2.5", "10").
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="chapter-number" className="text-right">Number</Label>
              <Input
                id="chapter-number"
                type="number"
                value={newChapterNumber}
                onChange={(e) => setNewChapterNumber(e.target.value)}
                className="col-span-3"
                placeholder="Chapter number"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddChapterOpen(false)}>Cancel</Button>
            <Button onClick={handleAddChapter} loading={isCreatingChapter}>Create Chapter</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Upload Pages Dialog */}
      {selectedChapter && manga && (
        <UploadChapterDialog
          isOpen={isUploadDialogOpen}
          setIsOpen={setIsUploadDialogOpen}
          manga={manga}
          chapter={selectedChapter}
          onUploadComplete={fetchMangaAndChapters}
        />
      )}
    </div>
  );
}
