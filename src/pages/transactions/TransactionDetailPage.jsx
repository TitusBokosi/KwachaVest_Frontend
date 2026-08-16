import { Link, useParams } from 'react-router-dom';
import {
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeft,
  CalendarDays,
  CircleDollarSign,
  CreditCard,
  FileText,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import { useTransaction } from '@/features/transactions/hooks/useTransactions';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export default function TransactionDetailPage() {
  const { id } = useParams();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useTransaction(id);

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center px-4">
        <LoadingSpinner />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full min-w-0 px-4 py-6 lg:px-6">
        <Card>
          <CardContent className="flex min-h-[250px] flex-col items-center justify-center gap-4 text-center">
            <FileText className="size-10 text-muted-foreground" />

            <div>
              <h2 className="text-lg font-semibold">
                Unable to load transaction
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {error?.response?.data?.message ||
                  'The transaction could not be loaded.'}
              </p>
            </div>

            <Button asChild variant="outline">
              <Link to="/dashboard/transactions">
                <ArrowLeft />
                Back to Transactions
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const transaction = data?.data;

  if (!transaction) {
    return (
      <div className="w-full min-w-0 px-4 py-6 lg:px-6">
        <Card>
          <CardContent className="flex min-h-[250px] flex-col items-center justify-center gap-4 text-center">
            <FileText className="size-10 text-muted-foreground" />

            <div>
              <h2 className="text-lg font-semibold">
                Transaction not found
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                This transaction may no longer exist.
              </p>
            </div>

            <Button asChild variant="outline">
              <Link to="/dashboard/transactions">
                <ArrowLeft />
                Back to Transactions
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isDeposit = transaction.type === 'DEPOSIT';

  const formattedType =
    transaction.type?.replaceAll('_', ' ') || 'Transaction';

  const formattedStatus =
    transaction.status?.replaceAll('_', ' ') || 'UNKNOWN';

  const formattedDate = transaction.createdAt
    ? new Date(transaction.createdAt).toLocaleString()
    : 'Unknown';

  return (
    <div className="w-full min-w-0 px-4 py-6 lg:px-6">
      {/* Header */}
      <div className="mb-6">
        <Button asChild variant="ghost" className="mb-4 -ml-2">
          <Link to="/dashboard/transactions">
            <ArrowLeft />
            Back to Transactions
          </Link>
        </Button>

        <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Transaction Details
            </h1>

            <p className="mt-1 truncate text-sm text-muted-foreground">
              {transaction.reference || transaction.id}
            </p>
          </div>

          <Badge
            variant="outline"
            className="w-fit"
          >
            {formattedStatus}
          </Badge>
        </div>
      </div>

      <div className="grid min-w-0 gap-6 lg:grid-cols-3">
        {/* Main transaction information */}
        <Card className="min-w-0 lg:col-span-2">
          <CardHeader>
            <CardTitle>Transaction Information</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Amount */}
              <div className="min-w-0">
                <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <CircleDollarSign className="size-4" />
                  Amount
                </div>

                <p
                  className={`text-2xl font-bold tabular-nums ${
                    isDeposit
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {isDeposit ? '+' : '-'} MWK{' '}
                  {Number(transaction.amount).toLocaleString()}
                </p>
              </div>

              {/* Type */}
              <div className="min-w-0">
                <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                  {isDeposit ? (
                    <ArrowDownLeft className="size-4" />
                  ) : (
                    <ArrowUpRight className="size-4" />
                  )}
                  Type
                </div>

                <p className="font-medium">
                  {formattedType}
                </p>
              </div>

              {/* Date */}
              <div className="min-w-0">
                <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="size-4" />
                  Date
                </div>

                <p className="break-words font-medium">
                  {formattedDate}
                </p>
              </div>

              {/* Reference */}
              <div className="min-w-0">
                <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <CreditCard className="size-4" />
                  Reference
                </div>

                <p className="break-all font-medium">
                  {transaction.reference || 'N/A'}
                </p>
              </div>

              {/* Description */}
              {transaction.description && (
                <div className="min-w-0 sm:col-span-2">
                  <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <FileText className="size-4" />
                    Description
                  </div>

                  <p className="break-words text-sm">
                    {transaction.description}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Savings account */}
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Savings Account</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">
                  Account
                </p>

                <p className="mt-1 truncate font-medium">
                  {transaction.savingsAccount?.name ||
                    'Savings Account'}
                </p>
              </div>

              {transaction.savingsAccount?.id && (
                <Button
                  asChild
                  variant="outline"
                  className="w-full"
                >
                  <Link
                    to={`/dashboard/savings/${transaction.savingsAccount.id}`}
                  >
                    View Savings Account
                  </Link>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}