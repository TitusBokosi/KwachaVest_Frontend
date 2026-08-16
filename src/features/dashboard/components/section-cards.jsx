'use client';

import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { WalletIcon, PlusIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDashboardOverview } from '@/features/dashboard/hooks/useDashboardOverview';
import { ROUTES } from '@/constants/Routes';

export function SectionCards() {
  const navigate = useNavigate();

  const { totalBalance, savingsAccounts, isLoading } = useDashboardOverview();

  if (isLoading) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      {/* NO ACCOUNTS STATE */}
      {savingsAccounts.length === 0 && (
        <Card className="@container/card">
          <CardHeader>
            <CardDescription>Savings Account</CardDescription>

            <CardTitle className="text-xl">
              You don't have any savings accounts yet
            </CardTitle>
          </CardHeader>

          <CardFooter>
            <Button onClick={() => navigate(ROUTES.CREATE_SAVINGS)}>
              <PlusIcon />
              Create your first account
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* DASHBOARD CONTENT WHEN ACCOUNTS EXIST */}
      {savingsAccounts.length > 0 && (
        <>
          {/* TOTAL BALANCE */}
          <Card className="@container/card">
            <CardHeader>
              <CardDescription>Total Savings Balance</CardDescription>

              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                MWK {Number(totalBalance).toLocaleString()}
              </CardTitle>

              <Badge variant="outline">
                <WalletIcon />
                Savings
              </Badge>
            </CardHeader>

            <CardFooter className="text-sm text-muted-foreground">
              Across all your savings accounts
            </CardFooter>
          </Card>

          {/* SAVINGS ACCOUNTS */}
          {savingsAccounts.map((account) => (
            <Card
              key={account.id}
              className="@container/card cursor-pointer"
              onClick={() => navigate(ROUTES.SAVINGS_DETAIL(account.id))}
            >
              <CardHeader>
                <CardDescription>
                  {account.type.replace('_', ' ')}
                </CardDescription>

                <CardTitle className="text-2xl font-semibold tabular-nums">
                  MWK {Number(account.balance).toLocaleString()}
                </CardTitle>

                <Badge variant="outline">{account.status}</Badge>
              </CardHeader>

              <CardFooter className="flex-col items-start gap-1.5 text-sm">
                <div className="font-medium">{account.name}</div>

                <div className="text-muted-foreground">
                  {account.withdrawalPolicy}
                </div>
              </CardFooter>
            </Card>
          ))}

          {/* CREATE NEW ACCOUNT */}
          <Card className="@container/card flex items-center justify-center">
            <Button
              variant="outline"
              onClick={() => navigate(ROUTES.CREATE_SAVINGS)}
            >
              <PlusIcon />
              Create New Account
            </Button>
          </Card>
        </>
      )}
    </div>
  );
}
