
import { Link } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight, ReceiptText } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import { useTransactions } from '@/features/transactions/hooks/useTransactions';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';

export default function TransactionsPage() {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useTransactions();

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center px-4">
        <LoadingSpinner />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="px-4 py-6 lg:px-6">
        <Card>
          <CardContent className="flex min-h-[250px] flex-col items-center justify-center gap-3 text-center">
            <ReceiptText className="size-10 text-muted-foreground" />

            <div>
              <h2 className="text-lg font-semibold">
                Unable to load transactions
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {error?.response?.data?.message ||
                  'Something went wrong while loading your transactions.'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const transactions = data?.data ?? [];

  if (transactions.length === 0) {
    return (
      <div className="px-4 py-6 lg:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Transactions
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            View your deposits, withdrawals, and other account activity.
          </p>
        </div>

        <EmptyState
          title="No transactions yet"
          description="Your savings transactions will appear here once you start using your accounts."
          action={
            <Button asChild>
              <Link to="/dashboard/savings">
                View Savings Accounts
              </Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 px-4 py-6 lg:px-6">
      {/* Header */}
      <div className="mb-6 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Transactions
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            View your recent account activity.
          </p>
        </div>

        <Button asChild variant="outline" className="w-full sm:w-auto">
          <Link to="/dashboard/savings">
            View Savings Accounts
          </Link>
        </Button>
      </div>

      {/* Transactions */}
      <Card className="w-full min-w-0">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>
            Your latest savings account activity.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          <div className="divide-y">
            {transactions.map((transaction) => {
              const isDeposit =
                transaction.type === 'DEPOSIT';

              return (
                <Link
                  key={transaction.id}
                  to={`/dashboard/transactions/${transaction.id}`}
                  className="block transition-colors hover:bg-muted/50"
                >
                  <div className="flex min-w-0 flex-col gap-3 px-4 py-4 sm:px-6">
                    {/* Top row */}
                    <div className="flex min-w-0 items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
                          {isDeposit ? (
                            <ArrowDownLeft className="size-4" />
                          ) : (
                            <ArrowUpRight className="size-4" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-medium">
                            {transaction.type?.replaceAll('_', ' ')}
                          </p>

                          <p className="truncate text-sm text-muted-foreground">
                            {transaction.savingsAccount?.name ||
                              'Savings Account'}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p
                          className={`font-semibold tabular-nums ${
                            isDeposit
                              ? 'text-green-600 dark:text-green-400'
                              : 'text-red-600 dark:text-red-400'
                          }`}
                        >
                          {isDeposit ? '+' : '-'} MWK{' '}
                          {Number(transaction.amount).toLocaleString()}
                        </p>

                        <Badge
                          variant="outline"
                          className="mt-1"
                        >
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>

                    {/* Bottom row */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-12 text-xs text-muted-foreground">
                      <span>
                        {transaction.createdAt
                          ? new Date(
                              transaction.createdAt,
                            ).toLocaleDateString()
                          : 'Unknown date'}
                      </span>

                      {transaction.reference && (
                        <span className="max-w-full truncate">
                          Ref: {transaction.reference}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

