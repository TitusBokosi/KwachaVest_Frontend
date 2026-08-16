import { Link } from 'react-router-dom';
import {
  Users,
  Wallet,
  ArrowLeftRight,
  UserCheck,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { LoadingSpinner } from '@/components/common/LoadingSpinner';

import { StatsCard } from '@/features/admin/components/StatsCard';
import { useDashboardStats } from '@/features/admin/hooks/useDashboardStats';

export default function AdminDashboardPage() {
  const { data, isLoading, error } = useDashboardStats();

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
        Unable to load admin dashboard.
      </div>
    );
  }

  const stats = data?.data ?? data ?? {};

  const users = stats.users ?? {};
  const savings = stats.savings ?? {};
  const transactions = stats.transactions ?? {};

  return (
    <div className="w-full min-w-0 space-y-6 p-4 md:p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Admin Dashboard
        </h1>

        <p className="text-sm text-muted-foreground sm:text-base">
          Overview of KwachaVest.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Users"
          value={users.total ?? 0}
          description={`${users.active ?? 0} active users`}
          icon={Users}
        />

        <StatsCard
          title="Savings"
          value={savings.totalAccounts ?? 0}
          description={`MWK ${Number(
            savings.totalBalance ?? 0,
          ).toLocaleString()} total balance`}
          icon={Wallet}
        />

        <StatsCard
          title="Transactions"
          value={transactions.totalSuccessful ?? 0}
          description={`MWK ${Number(
            transactions.totalSuccessfulAmount ?? 0,
          ).toLocaleString()} successful`}
          icon={ArrowLeftRight}
        />

        <StatsCard
          title="Active Users"
          value={users.active ?? 0}
          description="Currently active accounts"
          icon={UserCheck}
        />
      </div>

      {/* Management */}
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Savings Management</CardTitle>
          </CardHeader>

          <CardContent>
            <Button asChild className="w-full sm:w-auto">
              <Link to="/dashboard/admin/savings">
                View Savings Accounts
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Audit Logs</CardTitle>
          </CardHeader>

          <CardContent>
            <Button asChild className="w-full sm:w-auto">
              <Link to="/dashboard/admin/audit-logs">
                View Audit Logs
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Savings breakdown */}
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Savings by Status</CardTitle>
          </CardHeader>

          <CardContent>
            {savings.byStatus?.length > 0 ? (
              <div className="space-y-3">
                {savings.byStatus.map((item, index) => (
                  <div
                    key={item.status ?? index}
                    className="flex items-center justify-between gap-4"
                  >
                    <span className="truncate text-sm">
                      {formatLabel(item.status)}
                    </span>

                    <span className="font-medium tabular-nums">
                      {item.count ?? item.total ?? 0}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No savings status data available.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Savings by Type</CardTitle>
          </CardHeader>

          <CardContent>
            {savings.byType?.length > 0 ? (
              <div className="space-y-3">
                {savings.byType.map((item, index) => (
                  <div
                    key={item.type ?? index}
                    className="flex items-center justify-between gap-4"
                  >
                    <span className="truncate text-sm">
                      {formatLabel(item.type)}
                    </span>

                    <span className="font-medium tabular-nums">
                      {item.count ?? item.total ?? 0}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No savings type data available.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function formatLabel(value) {
  if (!value) return 'Unknown';

  return value
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}