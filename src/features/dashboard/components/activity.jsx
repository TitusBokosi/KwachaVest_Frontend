import { Link } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useTransactions } from '@/features/transactions/hooks/useTransactions';

export function Activity() {
  const { data, isLoading, isError } = useTransactions();

  const transactions = (data?.data ?? []).slice(0, 10);

  if (isError) {
    return null;
  }

  return (
    <div className="mt-6 flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-2xl font-bold">Activity</h3>
        <Button asChild variant="outline" size="sm">
          <Link to="/dashboard/transactions">View all</Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="flex min-h-[180px] items-center justify-center rounded-xl border border-border/70 bg-muted/10">
          <LoadingSpinner />
        </div>
      ) : transactions.length === 0 ? (
        <Card>
          <CardContent className="flex min-h-[120px] items-center justify-center text-sm text-muted-foreground">
            No recent activity yet.
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Last 10 transactions</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {transactions.map((transaction) => {
                const isDeposit = transaction.type === 'DEPOSIT';

                return (
                  <Link
                    key={transaction.id}
                    to={`/dashboard/transactions/${transaction.id}`}
                    className="block transition-colors hover:bg-muted/50"
                  >
                    <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
                          {isDeposit ? (
                            <ArrowDownLeft className="size-4 text-green-600" />
                          ) : (
                            <ArrowUpRight className="size-4 text-red-600" />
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
                        <Badge variant="outline" className="mt-1">
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
