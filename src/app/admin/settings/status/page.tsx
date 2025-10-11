
'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';
import { getMaintenanceStatus, saveMaintenanceStatus, type MaintenanceStatus } from '@/lib/firebase/status';
import { Skeleton } from '@/components/ui/skeleton';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Timestamp } from 'firebase/firestore';
import { useAdminAuth } from '@/context/admin-auth-context';
import { useRouter } from 'next/navigation';

const statusFormSchema = z.object({
  isEnabled: z.boolean().default(false),
  scheduledAt: z.date().optional(),
});

type StatusFormValues = z.infer<typeof statusFormSchema>;

export default function StatusSettingsPage() {
  const { hasPermission } = useAdminAuth();
  const router = useRouter();

  if (!hasPermission('canManageSettings')) {
    router.replace('/admin');
    return null;
  }

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const { toast } = useToast();

  const form = useForm<StatusFormValues>({
    resolver: zodResolver(statusFormSchema),
    defaultValues: {
      isEnabled: false,
      scheduledAt: undefined,
    },
  });

  useEffect(() => {
    const fetchStatus = async () => {
      setFetching(true);
      try {
        const status = await getMaintenanceStatus();
        if (status) {
          form.setValue('isEnabled', status.isEnabled);
          if (status.scheduledAt) {
            form.setValue('scheduledAt', status.scheduledAt.toDate());
          }
        }
      } catch (error) {
        console.error('Error fetching maintenance status:', error);
      } finally {
        setFetching(false);
      }
    };
    fetchStatus();
  }, [form]);

  const onSubmit = async (data: StatusFormValues) => {
    setLoading(true);
    try {
      const statusToSave: Partial<MaintenanceStatus> & { isEnabled: boolean } = {
        isEnabled: data.isEnabled,
        scheduledAt: data.scheduledAt ? Timestamp.fromDate(data.scheduledAt) : null,
      };
      
      await saveMaintenanceStatus(statusToSave);
      toast({
        title: 'Status Updated',
        description: 'Maintenance status has been updated successfully.',
      });
    } catch (error) {
      console.error('Error saving maintenance status:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'There was a problem saving the status. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Website Status</CardTitle>
        <CardDescription>Manage maintenance mode for the website.</CardDescription>
      </CardHeader>
      <CardContent>
        {fetching ? (
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-6 w-12" />
              <Skeleton className="h-4 w-32" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-10 w-full" />
            </div>
            <Skeleton className="h-10 w-24 self-end" />
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="isEnabled"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Enable Maintenance Mode</FormLabel>
                      <p className="text-sm text-muted-foreground">
                        Immediately take the site offline for maintenance.
                      </p>
                    </div>
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="scheduledAt"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Schedule Maintenance</FormLabel>
                     <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-[240px] pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date() || date < new Date('1900-01-01')}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <p className="text-sm text-muted-foreground">
                      Set a future date to automatically enable maintenance mode. Clear the date to disable scheduling.
                    </p>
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
