import { Link } from 'react-router-dom';
import { useState } from 'react';
import { PaginationControls } from '@/components/common/PaginationControls';
import { getPaginatedData } from '@/lib/pagination';

import { Button } from '@/components/ui/button';

import { SavingsAccountCard } from '@/features/savings/components/SavingsAccountCard';
import { SavingsFilters } from '@/features/savings/components/SavingsFilters';

import { useSavingsAccounts } from '@/features/savings/hooks/useSavingsAccounts';

import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';

import { ROUTES } from '@/constants/Routes';

export default function SavingsListPage() {
  const [status, setStatus] = useState('ALL');
  const [type, setType] = useState('ALL');
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useSavingsAccounts({
    page,
    pageSize: 20,
    ...(status !== 'ALL' && { status }),
    ...(type !== 'ALL' && { type }),
  });

  if (isLoading) {
    return (
      <div className="flex w-full min-w-0 items-center justify-center px-4 py-10">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full min-w-0 px-4 py-10">
        <EmptyState
          title="Unable to load savings accounts"
          description="Something went wrong while loading your savings accounts. Please try again."
        />
      </div>
    );
  }

  const pageData = getPaginatedData(data);
  const accounts = pageData.items;
  const hasFilters = status !== 'ALL' || type !== 'ALL';

  return (
    <main className="w-full min-w-0 max-w-full overflow-x-hidden">
      <div className="w-full min-w-0 max-w-full  py-4  sm:py-6 ">
        {/* Header */}
        <div className="flex w-full min-w-0 max-w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-2xl font-bold tracking-tight sm:text-3xl">
              Savings Accounts
            </h1>

            <p className="mt-1 break-words text-sm text-muted-foreground sm:text-base">
              Manage all your savings accounts.
            </p>
          </div>

          {accounts.length > 0 && (
            <Button asChild className="w-full shrink-0 sm:w-auto">
              <Link to={ROUTES.CREATE_SAVINGS}>Create New Account</Link>
            </Button>
          )}
        </div>

        <div className="mt-4">
          <SavingsFilters
            status={status}
            type={type}
            onStatusChange={(value) => {
              setStatus(value);
              setPage(1);
            }}
            onTypeChange={(value) => {
              setType(value);
              setPage(1);
            }}
          />
        </div>

        {/* Accounts */}
        <div className="mt-6 w-full min-w-0 max-w-full">
          {accounts.length === 0 ? (
            <div className="w-full min-w-0">
              <EmptyState
                title={
                  hasFilters
                    ? 'No accounts match these filters'
                    : 'No savings accounts yet'
                }
                description={
                  hasFilters
                    ? 'Try changing or clearing the selected filters.'
                    : 'Start saving by creating your first savings account.'
                }
                action={!hasFilters && (
                  <Button asChild className="w-full sm:w-auto">
                    <Link to={ROUTES.CREATE_SAVINGS}>
                      Create Your First Account
                    </Link>
                  </Button>
                )}
              />
            </div>
          ) : (
            <div className="grid w-full min-w-0 max-w-full grid-cols-1 gap-4  lg:grid-cols-2">
              {accounts.map((account) => (
                <Link
                  key={account.id}
                  to={ROUTES.SAVINGS_DETAIL(account.id)}
                  className="block min-w-0 max-w-full overflow-hidden"
                >
                  <SavingsAccountCard account={account} />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6">
          <PaginationControls
            page={pageData.page ?? page}
            totalPages={pageData.totalPages ?? 0}
            onPageChange={setPage}
          />
        </div>
      </div>
    </main>
  );
}
