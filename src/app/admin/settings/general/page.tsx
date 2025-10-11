
'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getSocialLinks, saveSocialLinks } from '@/lib/firebase/socials';
import { Skeleton } from '@/components/ui/skeleton';
import { useAdminAuth } from '@/context/admin-auth-context';
import { useRouter } from 'next/navigation';

const socialLinksFormSchema = z.object({
  youtube: z.string().url('Please enter a valid URL').or(z.literal('')),
  instagram: z.string().url('Please enter a valid URL').or(z.literal('')),
  discord: z.string().url('Please enter a valid URL').or(z.literal('')),
  linkedin: z.string().url('Please enter a valid URL').or(z.literal('')),
});

type SocialLinksFormValues = z.infer<typeof socialLinksFormSchema>;

export default function GeneralSettingsPage() {
  const { hasPermission } = useAdminAuth();
  const router = useRouter();

  if (!hasPermission('canManageSettings')) {
    router.replace('/admin');
    return null;
  }
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const { toast } = useToast();

  const form = useForm<SocialLinksFormValues>({
    resolver: zodResolver(socialLinksFormSchema),
    defaultValues: {
      youtube: '',
      instagram: '',
      discord: '',
      linkedin: '',
    },
  });

  useEffect(() => {
    const fetchLinks = async () => {
      setFetching(true);
      try {
        const links = await getSocialLinks();
        if (links) {
          form.reset(links);
        }
      } catch (error) {
        console.error('Error fetching social links:', error);
      } finally {
        setFetching(false);
      }
    };
    fetchLinks();
  }, [form]);

  const onSubmit = async (data: SocialLinksFormValues) => {
    setLoading(true);
    try {
      await saveSocialLinks(data);
      toast({
        title: 'Social Links Saved',
        description: 'Your social media links have been updated.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'There was a problem saving your social links.',
      });
    } finally {
      setLoading(false);
    }
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle>General Settings</CardTitle>
        <CardDescription>Manage general application settings, like social media links.</CardDescription>
      </CardHeader>
      <CardContent>
         {fetching ? (
            <div className="space-y-4">
                <Skeleton className="h-8 w-1/4" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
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
                    name="youtube"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>YouTube URL</FormLabel>
                        <FormControl>
                            <Input placeholder="https://youtube.com/..." {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="instagram"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Instagram URL</FormLabel>
                        <FormControl>
                            <Input placeholder="https://instagram.com/..." {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="discord"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Discord URL</FormLabel>
                        <FormControl>
                            <Input placeholder="https://discord.gg/..." {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="linkedin"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>LinkedIn URL</FormLabel>
                        <FormControl>
                            <Input placeholder="https://linkedin.com/in/..." {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
              <div className="flex justify-end">
                <Button type="submit" loading={loading}>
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
