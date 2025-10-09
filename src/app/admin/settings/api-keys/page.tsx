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
import { getApiKey, saveApiKey } from '@/lib/firebase/settings';
import { Skeleton } from '@/components/ui/skeleton';

const apiKeyFormSchema = z.object({
  iiliApiKey: z.string().min(1, 'API Key is required'),
});

type ApiKeyFormValues = z.infer<typeof apiKeyFormSchema>;

export default function ApiKeysPage() {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const { toast } = useToast();
  
  const form = useForm<ApiKeyFormValues>({
    resolver: zodResolver(apiKeyFormSchema),
    defaultValues: {
      iiliApiKey: '',
    },
  });

  useEffect(() => {
    const fetchKey = async () => {
      setFetching(true);
      try {
        const key = await getApiKey('iili.io');
        if (key) {
          form.setValue('iiliApiKey', key);
        }
      } catch (error) {
        console.error('Error fetching API key:', error);
      } finally {
        setFetching(false);
      }
    };
    fetchKey();
  }, [form]);

  const onSubmit = async (data: ApiKeyFormValues) => {
    setLoading(true);
    try {
      await saveApiKey('iili.io', data.iiliApiKey);
      toast({
        title: 'API Key Saved',
        description: 'The iili.io API key has been updated successfully.',
      });
    } catch (error) {
      console.error('Error saving API key:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'There was a problem saving the API key. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>API Keys</CardTitle>
        <CardDescription>Manage API keys for third-party services.</CardDescription>
      </CardHeader>
      <CardContent>
        {fetching ? (
            <div className="space-y-4">
                <Skeleton className="h-8 w-1/4" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-24 self-end" />
            </div>
        ) : (
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                control={form.control}
                name="iiliApiKey"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>iili.io API Key</FormLabel>
                    <FormControl>
                        <Input type="password" placeholder="Enter your iili.io API key" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                
                <div className="flex justify-end">
                <Button type="submit" loading={loading}>
                    Save Key
                </Button>
                </div>
            </form>
            </Form>
        )}
      </CardContent>
    </Card>
  );
}
