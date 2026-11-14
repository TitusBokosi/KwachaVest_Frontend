import { useState } from 'react';
import { Link } from 'react-router-dom';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { PaginationControls } from '@/components/common/PaginationControls';
import { getPaginatedData } from '@/lib/pagination';
import { ROUTES } from '@/constants/Routes';

import { useAdminSavingsAccounts } from '@/features/admin/hooks/useAdminSavings';

export default function AdminSavingsPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('ALL');
  const [type, setType] = useState('ALL');
  const [userId, setUserId] = useState('');
  const [userIdInput, setUserIdInput] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useAdminSavingsAccounts({
    page,
    pageSize: 20,
    ...(status !== 'ALL' && { status }),
    ...(type !== 'ALL' && { type }),
    ...(userId.trim() && { userId: userId.trim() }),
    ...(search.trim() && { q: search.trim() }),
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center text-destructive">
        Unable to load savings accounts.
      </div>
    );
  }

  const pageData = getPaginatedData(data);
  const accounts = pageData.items;

  return (
    <div className="w-full min-w-0 space-y-6 ">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Savings Accounts
        </h1>

        <p className="text-sm text-muted-foreground">
          Manage customer savings accounts.
        </p>
      </div>

      {/* Filters */}
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
        <Input
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Search account or owner"
          aria-label="Search savings accounts"
          className="sm:max-w-xs"
        />
        <Input
          value={userIdInput}
          onChange={(event) => setUserIdInput(event.target.value)}
          placeholder="Filter by user ID"
          aria-label="Filter savings accounts by user ID"
          className="sm:max-w-xs"
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setUserId(userIdInput.trim());
            setPage(1);
          }}
        >
          Apply user filter
        </Button>
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
          className="h-10 w-full rounded-md border bg-background px-3 text-sm sm:w-auto"
        >
          <option value="ALL">All statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
          <option value="PAUSED">Paused</option>
          <option value="FROZEN">Frozen</option>
        </select>

        <select
          value={type}
          onChange={(event) => {
            setType(event.target.value);
            setPage(1);
          }}
          className="h-10 w-full rounded-md border bg-background px-3 text-sm sm:w-auto"
        >
          <option value="ALL">All types</option>
          <option value="TIME_BASED">Time based</option>
          <option value="TARGET_BASED">Target based</option>
        </select>
      </div>

      {accounts.length === 0 ? (
        <Card>
          <CardContent className="flex min-h-[200px] items-center justify-center">
            <p className="text-sm text-muted-foreground">
              No savings accounts found.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {accounts.map((account) => (
            <Link
              key={account.id}
              to={ROUTES.ADMIN_SAVINGS_DETAIL(account.id)}
              className="min-w-0"
            >
              <Card className="h-full min-w-0 transition-colors hover:bg-muted/50">
                <CardHeader className="min-w-0">
                  <div className="flex min-w-0 items-start justify-between gap-3">
                    <CardTitle className="min-w-0 truncate text-lg">
                      {account.name}
                    </CardTitle>

                    <Badge
                      variant={
                        account.status === 'FROZEN' ? 'destructive' : 'outline'
                      }
                    >
                      {account.status}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Balance</p>

                    <p className="text-xl font-semibold tabular-nums">
                      MWK {Number(account.balance ?? 0).toLocaleString()}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Type</p>

                      <p className="truncate">{formatType(account.type)}</p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">
                        Withdrawal
                      </p>

                      <p className="truncate">
                        {account.withdrawalPolicy ?? '—'}
                      </p>
                    </div>
                  </div>
                  <div className="min-w-0 text-sm">
                    <p className="text-xs text-muted-foreground">Owner</p>
                    <p className="truncate">{account.user?.fullName ?? '—'}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {account.user?.email ?? account.userId}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
      <PaginationControls
        page={pageData.page ?? page}
        totalPages={pageData.totalPages ?? 0}
        onPageChange={setPage}
      />
    </div>
  );
}

function formatType(type) {
  return type
    ?.replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
