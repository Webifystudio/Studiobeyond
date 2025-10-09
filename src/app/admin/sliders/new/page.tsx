'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { addSlider } from '@/lib/firebase/sliders';
import { useRouter } from 'next/navigation';

const sliderFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  redirectUrl: z.string().url('Please enter a valid URL'),
  imageUrl: z.string().url('Please enter a valid image URL'),
});

type SliderFormValues = z.infer<typeof sliderFormSchema>;

export default function AddSliderPage() {
  const [loading, setLoading] = useState(false);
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
                  <FormLabel>Image URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/image.png" {...field} />
                  </FormControl>
                   <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="flex justify-end">
              <Button type="submit" loading={loading}>
                Add Slider
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
