import { Link } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useTransactions } from '@/features/transactions/hooks/useTransactions';
import TransactionItem from './Transaction';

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
        <div>
          <CardContent className="p-0">
            <div className="divide-y">
              {transactions.map((transaction) => {
                return (
                  <Link
                    key={transaction.id}
                    to={`/dashboard/transactions/${transaction.id}`}
                  >
                    <TransactionItem transaction={transaction} />
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </div>
      )}
    </div>
  );
}
