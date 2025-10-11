
'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useParams } from 'next/navigation';
import axios from 'axios';
import { getManga, updateManga } from '@/lib/firebase/mangas';
import { getCategories, type Category } from '@/lib/firebase/categories';
import { useAdminAuth } from '@/context/admin-auth-context';

const mangaFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  author: z.string().min(1, 'Author name is required'),
  language: z.string().min(1, 'Language is required'),
  coverImageUrl: z.string().url('Please upload a cover image'),
  categoryIds: z.array(z.string()).refine(value => value.some(item => item), {
    message: "You have to select at least one category.",
  }),
});

type MangaFormValues = z.infer<typeof mangaFormSchema>;

export default function EditMangaPage() {
  const { hasPermission } = useAdminAuth();
  const router = useRouter();

  if (!hasPermission('canManageMangas')) {
    router.replace('/admin');
    return null;
  }
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const { toast } = useToast();
  const params = useParams();
  const mangaId = params.id as string;

  const form = useForm<MangaFormValues>({
    resolver: zodResolver(mangaFormSchema),
  });

  useEffect(() => {
    const fetchMangaAndCategories = async () => {
      if (!mangaId) return;
      setFetching(true);
      try {
        const [mangaData, categoriesData] = await Promise.all([
          getManga(mangaId),
          getCategories(),
        ]);
        
        setCategories(categoriesData);

        if (mangaData) {
          form.setValue('title', mangaData.title);
          form.setValue('description', mangaData.description);
          form.setValue('author', mangaData.author);
          form.setValue('language', mangaData.language);
          form.setValue('coverImageUrl', mangaData.coverImageUrl);
          form.setValue('categoryIds', mangaData.categoryIds);
        } else {
          toast({ variant: 'destructive', title: 'Not Found', description: 'Manga not found.' });
          router.push('/admin/mangas');
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch manga data.' });
      } finally {
        setFetching(false);
      }
    };
    fetchMangaAndCategories();
  }, [mangaId, form, router, toast]);

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await axios.post('/api/upload', formData, {
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(percentCompleted);
          }
        },
      });

      const imageUrl = response.data?.imageUrl;
      if (imageUrl) {
        form.setValue('coverImageUrl', imageUrl, { shouldValidate: true });
        toast({ title: 'Image Uploaded', description: 'New cover image has been uploaded.' });
      } else {
        throw new Error('Image URL not found in response.');
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Image upload failed.';
      toast({ variant: 'destructive', title: 'Upload Failed', description: errorMessage });
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data: MangaFormValues) => {
    setLoading(true);
    try {
      await updateManga(mangaId, data);
      toast({ title: 'Manga Updated', description: 'The manga has been successfully updated.' });
      router.push('/admin/mangas');
    } catch (error) {
      console.error('Error updating manga:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not update the manga.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Manga</CardTitle>
        <CardDescription>Update the details for this manga.</CardDescription>
      </CardHeader>
      <CardContent>
        {fetching ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-1/4" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-full" />
            <div className="flex justify-end">
              <Skeleton className="h-10 w-24" />
            </div>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
               <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Manga title" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Manga description" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="author"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Author</FormLabel>
                    <FormControl>
                      <Input placeholder="Author's name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="language"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Language</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., English" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="coverImageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cover Image</FormLabel>
                    <FormControl>
                      <Input 
                        type="file" 
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={uploading}
                      />
                    </FormControl>
                    <FormDescription>
                      Upload a new image to replace the current one.
                    </FormDescription>
                    {uploading && <Progress value={uploadProgress} className="w-[60%] mt-2" />}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
              control={form.control}
              name="categoryIds"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-base">Categories</FormLabel>
                    <FormDescription>Select the categories this manga belongs to.</FormDescription>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {categories.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="categoryIds"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...(field.value || []), item.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.name}
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

              <div className="flex justify-end">
                <Button type="submit" loading={loading} disabled={uploading}>
                  Save Changes
                </Button>
              </div>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
