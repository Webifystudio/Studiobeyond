
'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { findUserByEmail, saveRole, PERMISSIONS, type RoleData } from '@/lib/firebase/roles';
import { UserProfile } from '@/lib/firebase/users';
import { zodResolver } from '@hookform/resolvers/zod';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials } from '@/lib/utils';
import { useAdminAuth } from '@/context/admin-auth-context';


const roleFormSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  isAdministrator: z.boolean().default(false),
  ...Object.fromEntries(PERMISSIONS.map(p => [p.id, z.boolean().default(false)]))
}).refine(data => {
    if (data.isAdministrator) return true;
    return PERMISSIONS.some(p => data[p.id as keyof typeof data]);
}, {
    message: 'At least one permission must be selected if not an administrator.',
    path: ['canManageMangas'], // Show error under the first permission
});

type RoleFormValues = z.infer<typeof roleFormSchema>;

export default function AddRolePage() {
    const { hasPermission } = useAdminAuth();
    const router = useRouter();

    if (!hasPermission('canManageUsers')) {
        router.replace('/admin');
        return null;
    }

  const [loading, setLoading] = useState(false);
  const [foundUser, setFoundUser] = useState<UserProfile | null>(null);
  const { toast } = useToast();

  const form = useForm<RoleFormValues>({
    resolver: zodResolver(roleFormSchema),
    defaultValues: {
      email: '',
      isAdministrator: false,
      ...Object.fromEntries(PERMISSIONS.map(p => [p.id, false]))
    },
  });

  const handleSearchUser = async () => {
    const email = form.getValues('email');
    if (!email) {
      form.setError('email', { message: 'Email is required to search for a user.' });
      return;
    }
    setLoading(true);
    setFoundUser(null);
    try {
      const user = await findUserByEmail(email);
      if (user) {
        setFoundUser(user);
        toast({ title: 'User Found', description: `Found user: ${user.displayName || user.email}` });
      } else {
        toast({ variant: 'destructive', title: 'User Not Found', description: 'No user exists with this email address.' });
      }
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to search for user.' });
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: RoleFormValues) => {
    if (!foundUser) {
      toast({ variant: 'destructive', title: 'No User Selected', description: 'Please find a user before saving a role.' });
      return;
    }
    setLoading(true);
    try {
      const roleData: RoleData = {
        isAdministrator: data.isAdministrator,
        canManageMangas: data.canManageMangas,
        canManageCategories: data.canManageCategories,
        canManageSliders: data.canManageSliders,
        canManageUsers: data.canManageUsers,
        canManageSettings: data.canManageSettings,
      };
      await saveRole(foundUser.uid, roleData);
      toast({ title: 'Role Saved', description: `Permissions for ${foundUser.email} have been updated.` });
      router.push('/admin/roles');
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Could not save the role.' });
    } finally {
      setLoading(false);
    }
  };

  const isAdministrator = form.watch('isAdministrator');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add or Edit Role</CardTitle>
        <CardDescription>Assign permissions to a user by searching for their email.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>User Email</FormLabel>
                  <div className="flex gap-2">
                    <FormControl>
                      <Input placeholder="user@example.com" {...field} />
                    </FormControl>
                    <Button type="button" onClick={handleSearchUser} loading={loading && !foundUser}>
                      Search User
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {foundUser && (
                <div className='p-4 border rounded-lg bg-muted/50 flex items-center gap-4'>
                    <Avatar>
                        <AvatarImage src={foundUser.photoURL || undefined} />
                        <AvatarFallback>{getInitials(foundUser.displayName || foundUser.email || 'U')}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className='font-semibold'>{foundUser.displayName}</p>
                        <p className='text-sm text-muted-foreground'>{foundUser.email}</p>
                    </div>
                </div>
            )}

            <FormField
              control={form.control}
              name="isAdministrator"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Administrator</FormLabel>
                    <FormDescription>
                      Grants this user all current and future permissions.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={!foundUser}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            
            <FormItem>
                <FormLabel className="text-base">Permissions</FormLabel>
                <FormDescription>
                    Assign individual permissions if the user is not an administrator.
                </FormDescription>
                <div className="space-y-4 pt-4">
                {PERMISSIONS.map((permission) => (
                    <FormField
                    key={permission.id}
                    control={form.control}
                    name={permission.id}
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                        <FormControl>
                            <Checkbox
                            checked={field.value || isAdministrator}
                            onCheckedChange={field.onChange}
                            disabled={isAdministrator || !foundUser}
                            />
                        </FormControl>
                        <FormLabel className="font-normal">
                            {permission.label}
                        </FormLabel>
                        </FormItem>
                    )}
                    />
                ))}
                </div>
                <FormMessage />
            </FormItem>

            <div className="flex justify-end">
              <Button type="submit" loading={loading} disabled={!foundUser}>
                Save Role
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
