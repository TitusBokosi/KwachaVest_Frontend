import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';

import { PaginationControls } from '@/components/common/PaginationControls';
import { getPaginatedData } from '@/lib/pagination';

import { Button } from '@/components/ui/button';

import { SavingsAccountCard } from '@/features/savings/components/SavingsAccountCard';
import { SavingsFilters } from '@/features/savings/components/SavingsFilters';

import { useSavingsAccounts } from '@/features/savings/hooks/useSavingsAccounts';

import { EmptyState } from '@/components/common/EmptyState';

import { ROUTES } from '@/constants/Routes';

function CardSkeletonGrid() {
  return (
    <div
      className="grid w-full min-w-0 grid-cols-1 gap-4 lg:grid-cols-2"
      aria-busy="true"
      aria-label="Loading savings accounts"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="space-y-4 rounded-xl border bg-card p-5"
          style={{ animationDelay: `${index * 120}ms` }}
        >
          <div className="flex items-center justify-between">
            <div className="h-5 w-40 animate-pulse rounded bg-muted" />
            <div className="h-6 w-16 animate-pulse rounded-full bg-muted" />
          </div>
          <div className="h-8 w-32 animate-pulse rounded bg-muted" />
          <div className="h-2 w-full animate-pulse rounded-full bg-muted" />
          <div className="flex justify-between">
            <div className="h-4 w-24 animate-pulse rounded bg-muted" />
            <div className="h-4 w-20 animate-pulse rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}

function PageHeader({ showCreate }) {
  return (
    <header className="flex w-full min-w-0 max-w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-2xl font-bold tracking-tight sm:text-3xl">
          Savings Accounts
        </h1>
        <p className="mt-1 break-words text-sm text-muted-foreground sm:text-base">
          Manage all your savings accounts.
        </p>
      </div>

      {showCreate && (
        <Button asChild className="w-full shrink-0 sm:w-auto">
          <Link
            to={ROUTES.CREATE_SAVINGS}
            className="flex w-fit flex-row items-center justify-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Create New Account
          </Link>
        </Button>
      )}
    </header>
  );
}

export default function SavingsListPage() {
  const [status, setStatus] = useState('ALL');
  const [type, setType] = useState('ALL');
  const [page, setPage] = useState(1);

  const { data, isLoading, error, refetch } = useSavingsAccounts({
    page,
    pageSize: 20,
    ...(status !== 'ALL' && { status }),
    ...(type !== 'ALL' && { type }),
  });

  const pageData = !isLoading && !error ? getPaginatedData(data) : null;
  const accounts = pageData?.items ?? [];
  const hasFilters = status !== 'ALL' || type !== 'ALL';

  const renderContent = () => {
    if (isLoading) {
      return <CardSkeletonGrid />;
    }

    if (error) {
      return (
        <EmptyState
          title="Unable to load savings accounts"
          description="Something went wrong while loading your savings accounts. Please try again."
          action={
            <Button
              type="button"
              variant="outline"
              onClick={() => refetch()}
              className="w-full sm:w-auto"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </Button>
          }
        />
      );
    }

    if (accounts.length === 0) {
      return (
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
          action={
            !hasFilters && (
              <Button asChild className="w-full sm:w-auto">
                <Link to={ROUTES.CREATE_SAVINGS}>
                  <Plus className="h-4 w-4" />
                  Create your first account
                </Link>
              </Button>
            )
          }
        />
      );
    }

    return (
      <div className="grid w-full min-w-0 max-w-full grid-cols-1 gap-4 lg:grid-cols-2">
        {accounts.map((account, index) => (
          <Link
            key={account.id}
            to={ROUTES.SAVINGS_DETAIL(account.id)}
            style={{ animationDelay: `${Math.min(index, 6) * 60}ms` }}
            className={[
              'group block min-w-0 max-w-full rounded-xl outline-none',
              'animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500 motion-reduce:animate-none',
              'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg',
              'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            ].join(' ')}
          >
            <SavingsAccountCard account={account} />
          </Link>
        ))}
      </div>
    );
  };

  return (
    <main className="w-full min-w-0 max-w-full overflow-x-hidden">
      <div className="w-full min-w-0 max-w-full space-y-5 py-4 sm:py-6">
        <PageHeader showCreate={!isLoading && !error && accounts.length > 0} />

        <div>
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

        <div className="w-full min-w-0 max-w-full">{renderContent()}</div>

        {pageData && (
          <div className="pt-1">
            <PaginationControls
              page={pageData.page ?? page}
              totalPages={pageData.totalPages ?? 0}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>
    </main>
  );
}
