
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getAllRoles, type Role } from '@/lib/firebase/roles';
import { Pencil, PlusCircle, CheckCircle2, Shield } from 'lucide-react';
import { format } from 'date-fns';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { getInitials } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';
import { useAdminAuth } from '@/context/admin-auth-context';

export default function RolesListPage() {
  const { hasPermission } = useAdminAuth();
  const router = useRouter();

  if (!hasPermission('canManageUsers')) {
    router.replace('/admin');
    return null;
  }
  
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchRoles = async () => {
      setLoading(true);
      try {
        const rolesData = await getAllRoles();
        setRoles(rolesData);
      } catch (err) {
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to fetch roles.' });
      } finally {
        setLoading(false);
      }
    };
    fetchRoles();
  }, [toast]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>User Roles</CardTitle>
          <CardDescription>Manage user permissions for the admin panel.</CardDescription>
        </div>
        <Link href="/admin/roles/new">
          <Button>
            <PlusCircle className="mr-2" />
            Add New Role
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : roles.length === 0 ? (
          <div className="text-center text-muted-foreground py-12">
            <p>No roles assigned yet.</p>
            <Link href="/admin/roles/new" className="mt-2 inline-block">
              <Button>Assign the first role</Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Permissions</TableHead>
                  <TableHead>Date Assigned</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roles.map((role) => (
                  <TableRow key={role.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={role.userProfile?.photoURL || ''} />
                          <AvatarFallback>{getInitials(role.userProfile?.displayName || role.userProfile?.email || 'U')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{role.userProfile?.displayName}</p>
                          <p className="text-sm text-muted-foreground">{role.userProfile?.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {role.isAdministrator ? (
                        <Badge variant="default" className="gap-1.5 pl-2 pr-2.5">
                            <Shield className='h-3.5 w-3.5' /> Administrator
                        </Badge>
                      ) : (
                        <Badge variant="secondary">Custom</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        {role.canManageMangas && <CheckCircle2 className="h-4 w-4 text-green-500" title="Manage Mangas"/>}
                        {role.canManageCategories && <CheckCircle2 className="h-4 w-4 text-blue-500" title="Manage Categories"/>}
                        {role.canManageSliders && <CheckCircle2 className="h-4 w-4 text-yellow-500" title="Manage Sliders"/>}
                        {role.canManageUsers && <CheckCircle2 className="h-4 w-4 text-purple-500" title="Manage Users"/>}
                        {role.canManageSettings && <CheckCircle2 className="h-4 w-4 text-red-500" title="Manage Settings"/>}
                      </div>
                    </TableCell>
                    <TableCell>
                      {role.createdAt ? format(role.createdAt.toDate(), 'PPP') : 'N/A'}
                    </TableCell>
                    <TableCell>
                      <Link href={`/admin/roles/new?userId=${role.userId}&email=${role.userProfile?.email}`}>
                        <Button variant="outline" size="icon">
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
