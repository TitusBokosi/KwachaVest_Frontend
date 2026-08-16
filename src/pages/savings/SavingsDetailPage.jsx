import { useParams, useNavigate } from 'react-router-dom';

import { useSavingsAccount } from '@/features/savings/hooks/useSavingsAccount';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { SavingsStatusBadge } from '@/features/savings/components/SavingsStatusBadge';
import { ROUTES } from '@/constants/Routes';

export default function SavingsDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useSavingsAccount(id);

  if (isLoading) {
    return <p>Loading savings account...</p>;
  }

  const account = data?.data;

  if (!account) {
    return <p>Savings account not found.</p>;
  }

  const target = account.targetBasedDetails?.target;

  const progress = target
    ? Math.min((account.balance / target) * 100, 100)
    : null;

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">{account.name}</h1>

          <p className="text-muted-foreground">{account.type}</p>
        </div>

        <SavingsStatusBadge status={account.status} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Balance</CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-4xl font-bold">
            MK {Number(account.balance).toLocaleString()}
          </p>
          {target && (
            <div className='flex  mt-5 flex-col gap-2justify-between'>
              <p>Target: MK {target.toLocaleString()}</p>
              <p>{progress.toFixed(0)}% completed</p>
             </div>
          )}

        </CardContent>

      </Card>

  

      <div className="flex gap-3">
        <Button onClick={() => navigate(ROUTES.DEPOSIT(id))}>
          Deposit
        </Button>

        {account.status !== 'FROZEN' && (
          <Button variant="outline" onClick={() => navigate(ROUTES.WITHDRAW(id))}>
            Withdraw
          </Button>
        )}

        {account.status === 'ACTIVE' && (
          <Button variant="secondary">Pause</Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>

        <CardContent>
          {account.transactions?.length ? (
            account.transactions.map((tx) => (
              <div key={tx.id}>
                {tx.type}- MK {tx.amount}
              </div>
            ))
          ) : (
            <p>No transactions yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
