import { useState } from 'react';
import { Search, Shield, UserCheck, UserX } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { LoadingSpinner } from '@/components/common/LoadingSpinner';

import {
  useAdminUsers,
  useSearchAdminUsers,
  useAdminUserActions,
} from '@/features/admin/hooks/useAdminUsers';

export default function AdminUsersPage() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [page, setPage] = useState(1);

  const pageSize = 10;

  const listParams = {
    page,
    pageSize,
    ...(activeFilter !== 'ALL' && {
      isActive: activeFilter === 'ACTIVE',
    }),
  };

  const usersQuery = useAdminUsers(listParams);

  const searchQuery = useSearchAdminUsers({
    q: search,
    page,
    pageSize,
  });

  const { deactivate, reactivate, updateRole } =
    useAdminUserActions();

  const isSearching = search.trim().length > 0;

  const query = isSearching ? searchQuery : usersQuery;

  const response = query.data;

  const users =
    response?.data ??
    response?.results ??
    response?.items ??
    [];

  const pagination = response?.pagination ?? {};

  const handleDeactivate = (id) => {
    deactivate.mutate(id);
  };

  const handleReactivate = (id) => {
    reactivate.mutate(id);
  };

  const handleRoleChange = (user) => {
    const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN';

    updateRole.mutate({
      id: user.id,
      role: newRole,
    });
  };

  return (
    <div className="w-full min-w-0 space-y-6 p-4 md:p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Users
        </h1>

        <p className="text-sm text-muted-foreground">
          Manage KwachaVest users and their accounts.
        </p>
      </div>

      {/* Search + filter */}
      <Card className="min-w-0">
        <CardContent className="p-4">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search users..."
                className="pl-9"
              />
            </div>

            <div className="flex gap-2">
              <Button
                variant={
                  activeFilter === 'ALL'
                    ? 'default'
                    : 'outline'
                }
                onClick={() => {
                  setActiveFilter('ALL');
                  setPage(1);
                }}
              >
                All
              </Button>

              <Button
                variant={
                  activeFilter === 'ACTIVE'
                    ? 'default'
                    : 'outline'
                }
                onClick={() => {
                  setActiveFilter('ACTIVE');
                  setPage(1);
                }}
              >
                Active
              </Button>

              <Button
                variant={
                  activeFilter === 'INACTIVE'
                    ? 'default'
                    : 'outline'
                }
                onClick={() => {
                  setActiveFilter('INACTIVE');
                  setPage(1);
                }}
              >
                Inactive
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users */}
      <Card className="min-w-0 overflow-hidden">
        <CardHeader>
          <CardTitle>All Users</CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          {query.isLoading ? (
            <div className="flex justify-center p-8">
              <LoadingSpinner />
            </div>
          ) : query.error ? (
            <div className="p-6 text-center text-sm text-destructive">
              Unable to load users.
            </div>
          ) : users.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No users found.
            </div>
          ) : (
            <div className="divide-y">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex min-w-0 flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  {/* User information */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate font-medium">
                        {user.firstName} {user.lastName}
                      </h3>

                      <Badge
                        variant={
                          user.role === 'ADMIN'
                            ? 'default'
                            : 'outline'
                        }
                      >
                        {user.role}
                      </Badge>

                      <Badge
                        variant={
                          user.isActive
                            ? 'default'
                            : 'secondary'
                        }
                      >
                        {user.isActive
                          ? 'Active'
                          : 'Inactive'}
                      </Badge>
                    </div>

                    <p className="mt-1 truncate text-sm text-muted-foreground">
                      {user.email}
                    </p>

                    {user.phoneNumber && (
                      <p className="truncate text-sm text-muted-foreground">
                        {user.phoneNumber}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    {user.isActive ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleDeactivate(user.id)
                        }
                        disabled={deactivate.isPending}
                      >
                        <UserX />
                        Deactivate
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleReactivate(user.id)
                        }
                        disabled={reactivate.isPending}
                      >
                        <UserCheck />
                        Reactivate
                      </Button>
                    )}

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        handleRoleChange(user)
                      }
                      disabled={updateRole.isPending}
                    >
                      <Shield />

                      {user.role === 'ADMIN'
                        ? 'Make User'
                        : 'Make Admin'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            Page {pagination.page} of{' '}
            {pagination.totalPages}
          </p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={page <= 1}
              onClick={() =>
                setPage((current) => current - 1)
              }
            >
              Previous
            </Button>

            <Button
              variant="outline"
              disabled={
                page >= pagination.totalPages
              }
              onClick={() =>
                setPage((current) => current + 1)
              }
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}