
'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { addCategory } from '@/lib/firebase/categories';
import { useAdminAuth } from '@/context/admin-auth-context';

const categoryFormSchema = z.object({
  name: z.string().min(1, 'Category name is required'),
  imageUrl: z.string().url('Please upload an image for the category'),
});

type CategoryFormValues = z.infer<typeof categoryFormSchema>;

export default function AddCategoryPage() {
  const { hasPermission } = useAdminAuth();
  const router = useRouter();

  if (!hasPermission('canManageCategories')) {
    router.replace('/admin');
    return null;
  }

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categoryFormSchema),
    defaultValues: {
      name: '',
      imageUrl: '',
    },
  });

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadProgress(0);
    form.resetField('imageUrl');

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await axios.post('/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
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
        toast({ title: 'Image Uploaded', description: 'Category image has been uploaded.' });
      } else {
        throw new Error(response.data?.error || 'Image URL not found in response.');
      }
    } catch (error: any) {
      console.error('Error uploading image:', error);
      const errorMessage = error.response?.data?.error || 'Image upload failed. Please try again.';
      toast({ variant: 'destructive', title: 'Upload Failed', description: errorMessage });
      form.setError('imageUrl', { type: 'manual', message: 'Upload failed' });
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data: CategoryFormValues) => {
    setLoading(true);
    try {
      await addCategory(data);
      toast({ title: 'Category Added', description: 'The new category has been saved.' });
      router.push('/admin/categories');
    } catch (error) {
      console.error('Error adding category:', error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not add the category.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Category</CardTitle>
        <CardDescription>Create a new category to organize content.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Action, Romance, etc." {...field} />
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
                  <FormDescription>Upload an image for the category.</FormDescription>
                  {uploading && <Progress value={uploadProgress} className="w-[60%] mt-2" />}
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end">
              <Button type="submit" loading={loading} disabled={uploading}>
                Add Category
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
