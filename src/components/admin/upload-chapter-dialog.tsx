
'use client';

import React, { useState } from 'react';
import axios from 'axios';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import type { Manga } from '@/lib/firebase/mangas';
import type { Chapter } from '@/lib/firebase/chapters';
import { updateChapterImages } from '@/lib/firebase/chapters';
import { ScrollArea } from '../ui/scroll-area';
import { getSubscribersForManga } from '@/lib/firebase/subscriptions';
import { getUserProfile } from '@/lib/firebase/users';

interface UploadChapterDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  manga: Manga;
  chapter: Chapter;
  onUploadComplete: () => void;
}

interface UploadProgress {
  fileName: string;
  progress: number;
  status: 'uploading' | 'completed' | 'failed';
  imageUrl?: string;
}

export default function UploadChapterDialog({
  isOpen,
  setIsOpen,
  manga,
  chapter,
  onUploadComplete,
}: UploadChapterDialogProps) {
  const { toast } = useToast();
  const [files, setFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const selectedFiles = Array.from(event.target.files);
      setFiles(selectedFiles);
      setUploadProgress(
        selectedFiles.map(file => ({
          fileName: file.name,
          progress: 0,
          status: 'uploading',
        }))
      );
    }
  };

  const sendNotifications = async () => {
    try {
      const subscriberIds = await getSubscribersForManga(manga.id);
      if (subscriberIds.length === 0) return;

      const subscriberEmails: string[] = [];
      for (const userId of subscriberIds) {
        const userProfile = await getUserProfile(userId);
        if (userProfile?.email) {
          subscriberEmails.push(userProfile.email);
        }
      }

      if (subscriberEmails.length > 0) {
        await axios.post('/api/send-email', {
          emails: subscriberEmails,
          mangaTitle: manga.title,
          chapterName: chapter.name,
          mangaUrl: `${window.location.origin}/manga/${manga.id}`
        });
      }
    } catch (error) {
      console.error('Failed to send notifications:', error);
      toast({
        variant: 'destructive',
        title: 'Notification Error',
        description: 'Chapter was uploaded, but failed to send notifications.',
      });
    }
  }

  const handleUpload = async () => {
    if (files.length === 0) {
      toast({ variant: 'destructive', title: 'No files selected', description: 'Please select images to upload.' });
      return;
    }

    setIsUploading(true);
    const uploadedUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append('image', file);

      try {
        const response = await axios.post('/api/upload', formData, {
          onUploadProgress: (progressEvent) => {
            if (progressEvent.total) {
                const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                setUploadProgress(prev =>
                    prev.map((item, index) =>
                    index === i ? { ...item, progress: percentCompleted } : item
                    )
                );
            }
          },
        });
        
        const imageUrl = response.data?.imageUrl;
        if (!imageUrl) throw new Error('Image URL not found in response');

        uploadedUrls.push(imageUrl);
        setUploadProgress(prev =>
            prev.map((item, index) =>
            index === i ? { ...item, status: 'completed', progress: 100, imageUrl } : item
          )
        );
      } catch (error) {
        console.error(`Failed to upload ${file.name}:`, error);
        setUploadProgress(prev =>
            prev.map((item, index) =>
            index === i ? { ...item, status: 'failed', progress: 0 } : item
          )
        );
        toast({
          variant: 'destructive',
          title: `Upload Failed for ${file.name}`,
          description: 'Could not upload this image. Please try again.',
        });
        setIsUploading(false);
        return; 
      }
    }

    try {
      await updateChapterImages(manga.id, chapter.id, uploadedUrls);
      toast({
        title: 'Upload Successful',
        description: `${uploadedUrls.length} page(s) have been added to ${chapter.name}.`,
      });
      
      // Send notifications after successful upload and db update
      await sendNotifications();

      onUploadComplete();
    } catch (error) {
        console.error('Failed to save URLs to Firestore:', error);
        toast({
            variant: 'destructive',
            title: 'Database Error',
            description: 'Images were uploaded, but failed to save to the chapter.',
        });
    }


    setIsUploading(false);
    setFiles([]);
    setUploadProgress([]);
    setIsOpen(false);
  };

  const handleClose = () => {
    if (isUploading) return;
    setFiles([]);
    setUploadProgress([]);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upload Pages for &quot;{chapter.name}&quot;</DialogTitle>
          <DialogDescription>
            Select multiple images to upload as pages for this chapter. They will be ordered based on selection.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Input
            id="picture"
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            disabled={isUploading}
          />

          {files.length > 0 && (
             <ScrollArea className="h-40 w-full rounded-md border p-2">
                <div className="space-y-3">
                {uploadProgress.map((item, index) => (
                    <div key={index}>
                        <p className="text-sm font-medium truncate">{item.fileName}</p>
                        <div className="flex items-center gap-2">
                            <Progress value={item.progress} className="w-full h-2" />
                            <span className="text-xs text-muted-foreground">{item.progress}%</span>
                        </div>
                    </div>
                ))}
                </div>
             </ScrollArea>
          )}

        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleClose} disabled={isUploading}>
            Cancel
          </Button>
          <Button onClick={handleUpload} loading={isUploading} disabled={files.length === 0}>
            Upload {files.length > 0 ? `${files.length} Image(s)` : ''}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
