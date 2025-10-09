'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { addSlider } from '@/lib/firebase/sliders';
import { getApiKey } from '@/lib/firebase/settings';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Progress } from '@/components/ui/progress';

const sliderFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  redirectUrl: z.string().url('Please enter a valid URL'),
  imageUrl: z.string().url('Please upload an image'),
});

type SliderFormValues = z.infer<typeof sliderFormSchema>;

export default function AddSliderPage() {
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();
  const router = useRouter();
  
  const form = useForm<SliderFormValues>({
    resolver: zodResolver(sliderFormSchema),
    defaultValues: {
      title: '',
      description: '',
      redirectUrl: '',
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
      const apiKey = await getApiKey('iili.io');
      if (!apiKey) {
        toast({
          variant: 'destructive',
          title: 'API Key Missing',
          description: 'iili.io API key is not configured in settings.',
        });
        setUploading(false);
        return;
      }

      const formData = new FormData();
      formData.append('key', apiKey);
      formData.append('image', file);

      const response = await axios.post('https://iili.io/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(percentCompleted);
          }
        },
      });

      const imageUrl = response.data?.data?.url;
      if (imageUrl) {
        form.setValue('imageUrl', imageUrl, { shouldValidate: true });
        toast({
          title: 'Image Uploaded',
          description: 'Your image has been successfully uploaded.',
        });
      } else {
        throw new Error('Image URL not found in response.');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      toast({
        variant: 'destructive',
        title: 'Upload Failed',
        description: 'There was a problem uploading the image. Please try again.',
      });
      form.setError('imageUrl', { type: 'manual', message: 'Upload failed' });
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data: SliderFormValues) => {
    setLoading(true);
    try {
      await addSlider(data);
      toast({
        title: 'Slider Added',
        description: 'The new slider has been saved successfully.',
      });
      router.push('/admin/sliders');
    } catch (error) {
      console.error('Error adding slider:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'There was a problem adding the slider. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Slider</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter slider title" {...field} />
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
                    <Textarea placeholder="Enter slider description" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="redirectUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Redirect URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com" {...field} />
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
                  <FormLabel>Slider Image</FormLabel>
                  <FormControl>
                    <Input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                    />
                  </FormControl>
                  <FormDescription>
                    Upload the background image for the slider.
                  </FormDescription>
                  {uploading && <Progress value={uploadProgress} className="w-[60%]" />}
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex justify-end">
              <Button type="submit" loading={loading} disabled={uploading}>
                Add Slider
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
