import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';

import { SavingsStatusBadge } from './SavingsStatusBadge';

export function SavingsAccountCard({ account }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{account.name}</CardTitle>

            <CardDescription>
              {account.type === 'TARGET_BASED'
                ? 'Target Savings'
                : 'Time Based Savings'}
            </CardDescription>
          </div>

          <SavingsStatusBadge status={account.status} />
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-2xl font-semibold">
          MK {Number(account.balance).toLocaleString()}
        </p>
      </CardContent>
    </Card>
  );
}
