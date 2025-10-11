
'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useParams } from 'next/navigation';
import axios from 'axios';
import { getCategory, updateCategory } from '@/lib/firebase/categories';
import { useAdminAuth } from '@/context/admin-auth-context';

const categoryFormSchema = z.object({
  name: z.string().min(1, 'Category name is required'),
  imageUrl: z.string().url('Please upload an image for the category'),
});

type CategoryFormValues = z.infer<typeof categoryFormSchema>;

export default function EditCategoryPage() {
  const { hasPermission } = useAdminAuth();
  const router = useRouter();
  
  if (!hasPermission('canManageCategories')) {
    router.replace('/admin');
    return null;
  }

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();
  const params = useParams();
  const categoryId = params.id as string;

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: {
      name: '',
      imageUrl: '',
    },
  });

  useEffect(() => {
    if (!categoryId) return;
    const fetchCategory = async () => {
      setFetching(true);
      try {
        const categoryData = await getCategory(categoryId);
        if (categoryData) {
          form.setValue('name', categoryData.name);
          form.setValue('imageUrl', categoryData.imageUrl);
        } else {
          toast({ variant: 'destructive', title: 'Not Found', description: 'Category not found.' });
          router.push('/admin/categories');
        }
      } catch (error) {
        console.error('Error fetching category:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch category data.' });
      } finally {
        setFetching(false);
      }
    };
    fetchCategory();
  }, [categoryId, form, router, toast]);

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
        form.setValue('imageUrl', imageUrl, { shouldValidate: true });
        toast({ title: 'Image Uploaded', description: 'New category image has been uploaded.' });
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

  const onSubmit = async (data: CategoryFormValues) => {
    setLoading(true);
    try {
      await updateCategory(categoryId, data);
      toast({ title: 'Category Updated', description: 'The category has been successfully updated.' });
      router.push('/admin/categories');
    } catch (error) {
      console.error('Error updating category:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not update the category.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Category</CardTitle>
        <CardDescription>Update the details for this category.</CardDescription>
      </CardHeader>
      <CardContent>
        {fetching ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-1/4" />
            <Skeleton className="h-10 w-full" />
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
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Category name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="imageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category Image</FormLabel>
                    <FormControl>
                      <Input 
                        type="file" 
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={uploading}
                      />
                    </FormControl>
                    <FormDescription>
                      Upload a new image to replace the current one. Current image URL: <a href={field.value} target="_blank" rel="noopener noreferrer" className="text-primary underline">{field.value}</a>
                    </FormDescription>
                    {uploading && <Progress value={uploadProgress} className="w-[60%] mt-2" />}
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
