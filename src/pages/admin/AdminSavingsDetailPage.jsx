import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  CircleDollarSign,
  Clock,
  Lock,
  ShieldAlert,
  Unlock,
  User,
  Wallet,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

import {
  useAdminSavingsAccount,
  useFreezeSavingsAccount,
  useUnfreezeSavingsAccount,
} from '@/features/admin/hooks/useAdminSavings';

import { FreezeAccountDialog } from '@/features/admin/components/FreezeAccountDialog';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

function formatMoney(amount) {
  return `MWK ${Number(amount ?? 0).toLocaleString()}`;
}

function formatDate(date) {
  if (!date) return '—';

  return new Date(date).toLocaleDateString('en-MW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function formatDateTime(date) {
  if (!date) return '—';

  return new Date(date).toLocaleString('en-MW', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function statusVariant(status) {
  switch (status) {
    case 'ACTIVE':
      return 'default';

    case 'FROZEN':
      return 'destructive';

    case 'PAUSED':
      return 'secondary';

    case 'COMPLETED':
      return 'outline';

    case 'CANCELLED':
      return 'destructive';

    default:
      return 'outline';
  }
}

export default function AdminSavingsDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: response,
    isLoading,
    error,
  } = useAdminSavingsAccount(id);

  const freezeMutation = useFreezeSavingsAccount();
  const unfreezeMutation = useUnfreezeSavingsAccount();

  const account = response?.data ?? response;
  

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !account) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 px-4 text-center">
        <h2 className="text-xl font-semibold">
          Unable to load savings account
        </h2>

        <p className="text-sm text-muted-foreground">
          The savings account could not be found or could not be loaded.
        </p>

        <Button variant="outline" onClick={() => navigate(-1)}>
          <ArrowLeft />
          Go Back
        </Button>
      </div>
    );
  }

  const transactions = account.transactions ?? [];

  const isFrozen = account.status === 'FROZEN';

  const user = account.user;

  const timeBasedDetails = account.timeBasedDetails;
  const targetBasedDetails = account.targetBasedDetails;


  return (
    <div className="flex w-full min-w-0 flex-col gap-6 p-4 sm:p-6 lg:p-8">
      {/* HEADER */}
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(-1)}
            className="shrink-0"
          >
            <ArrowLeft />
          </Button>

          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">
              Admin / Savings Account
            </p>

            <h1 className="truncate text-2xl font-bold tracking-tight sm:text-3xl">
              {account.name}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge variant="outline">
                {account.type?.replace('_', ' ')}
              </Badge>

              <Badge variant={statusVariant(account.status)}>
                {account.status}
              </Badge>
            </div>
          </div>
        </div>

        {/* ACCOUNT ACTIONS */}
        <div className="flex flex-wrap gap-2">
          {isFrozen ? (
            <Button
              variant="outline"
              disabled={unfreezeMutation.isPending}
              onClick={() => unfreezeMutation.mutate(id)}
            >
              <Unlock />
              {unfreezeMutation.isPending ? 'Unfreezing...' : 'Unfreeze Account'}
            </Button>
          ) : (
            <FreezeAccountDialog
              accountId={id}
              onConfirm={(reason) =>
                freezeMutation.mutate({
                  id,
                  reason,
                })
              }
              isPending={freezeMutation.isPending}
            />
          )}
        </div>
      </div>

      {/* ACCOUNT OVERVIEW */}
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="min-w-0">
          <CardHeader>
            <CardDescription>Current Balance</CardDescription>

            <CardTitle className="flex items-center gap-2 text-2xl">
              <Wallet className="size-5 shrink-0" />
              <span className="truncate">
                {formatMoney(account.balance)}
              </span>
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardDescription>Account Type</CardDescription>

            <CardTitle className="flex items-center gap-2 text-lg">
              <CircleDollarSign className="size-5 shrink-0" />
              <span className="truncate">
                {account.type?.replace('_', ' ')}
              </span>
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardDescription>Withdrawal Policy</CardDescription>

            <CardTitle className="flex items-center gap-2 text-lg">
              <Lock className="size-5 shrink-0" />
              <span className="truncate">
                {account.withdrawalPolicy || '—'}
              </span>
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardDescription>Penalty</CardDescription>

            <CardTitle className="text-2xl">
              {account.penaltyPercentage ?? 0}%
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid min-w-0 gap-6 lg:grid-cols-3">
        {/* ACCOUNT DETAILS */}
        <Card className="min-w-0 lg:col-span-2">
          <CardHeader>
            <CardTitle>Account Details</CardTitle>

            <CardDescription>
              Complete information about this savings account.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <DetailItem
                label="Account ID"
                value={account.id}
              />

              <DetailItem
                label="Created"
                value={formatDateTime(account.createdAt)}
              />

              <DetailItem
                label="Status"
                value={account.status}
              />

              <DetailItem
                label="Matured At"
                value={formatDateTime(account.maturedAt)}
              />
            </div>

            <Separator />

            {/* TARGET BASED */}
            {account.type === 'TARGET_BASED' && targetBasedDetails && (
              <div>
                <h3 className="mb-4 font-semibold">
                  Target Savings Details
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <DetailItem
                    label="Target Amount"
                    value={formatMoney(targetBasedDetails.target)}
                  />

                  <DetailItem
                    label="Current Progress"
                    value={formatMoney(account.balance)}
                  />

                  <DetailItem
                    label="Remaining"
                    value={formatMoney(
                      Math.max(
                        0,
                        Number(targetBasedDetails.target) -
                          Number(account.balance),
                      ),
                    )}
                  />
                </div>
              </div>
            )}

            {/* TIME BASED */}
            {account.type === 'TIME_BASED' && timeBasedDetails && (
              <div>
                <h3 className="mb-4 font-semibold">
                  Time-Based Savings Details
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <DetailItem
                    label="Start Date"
                    value={formatDate(timeBasedDetails.startDate)}
                    icon={<CalendarDays />}
                  />

                  <DetailItem
                    label="Maturity Date"
                    value={formatDate(timeBasedDetails.maturityDate)}
                    icon={<Clock />}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* OWNER */}
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Account Owner</CardTitle>

            <CardDescription>
              User who owns this savings account.
            </CardDescription>
          </CardHeader>

          <CardContent>
            {user ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                    <User className="size-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-medium">
                      {user.firstName} {user.lastName}
                    </p>

                    <p className="truncate text-sm text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>

                <Separator />

                <DetailItem
                  label="User ID"
                  value={user.id}
                />

                <DetailItem
                  label="Phone"
                  value={user.phoneNumber}
                />

                <Button asChild variant="outline" className="w-full">
                  <Link to={`/admin/users/${user.id}`}>
                    View User
                  </Link>
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                User information unavailable.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* TRANSACTIONS */}
      <Card className="min-w-0">
        <CardHeader>
          <CardTitle>Transactions</CardTitle>

          <CardDescription>
            Every transaction associated with this savings account.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {transactions.length === 0 ? (
            <div className="flex min-h-[160px] items-center justify-center text-center">
              <div>
                <p className="font-medium">No transactions</p>

                <p className="mt-1 text-sm text-muted-foreground">
                  This savings account has no transactions yet.
                </p>
              </div>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm">
                <thead>
                  <tr className="border-b text-left">
                    <th className="px-4 py-3 font-medium">
                      Date
                    </th>

                    <th className="px-4 py-3 font-medium">
                      Type
                    </th>

                    <th className="px-4 py-3 font-medium">
                      Amount
                    </th>

                    <th className="px-4 py-3 font-medium">
                      Status
                    </th>

                    <th className="px-4 py-3 font-medium">
                      Reference
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((transaction) => (
                    <tr
                      key={transaction.id}
                      className="border-b last:border-0"
                    >
                      <td className="whitespace-nowrap px-4 py-3">
                        {formatDateTime(transaction.createdAt)}
                      </td>

                      <td className="px-4 py-3">
                        {transaction.type || '—'}
                      </td>

                      <td className="whitespace-nowrap px-4 py-3 font-medium">
                        {formatMoney(transaction.amount)}
                      </td>

                      <td className="px-4 py-3">
                        <Badge variant="outline">
                          {transaction.status || '—'}
                        </Badge>
                      </td>

                      <td className="max-w-[200px] truncate px-4 py-3 text-muted-foreground">
                        {transaction.reference ||
                          transaction.id ||
                          '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ADMIN WARNING */}
      {isFrozen && (
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <ShieldAlert className="size-5" />
              Account Frozen
            </CardTitle>

            <CardDescription>
              This account is currently frozen. The account owner
              cannot perform normal savings operations until it is
              unfrozen.
            </CardDescription>
          </CardHeader>
        </Card>
      )}
    </div>
  );
}

function DetailItem({ label, value, icon }) {
  return (
    <div className="min-w-0">
      <div className="mb-1 flex items-center gap-2 text-sm text-muted-foreground">
        {icon && <span className="shrink-0">{icon}</span>}
        <span>{label}</span>
      </div>

      <p className="break-words font-medium">
        {value ?? '—'}
      </p>
    </div>
  );
}