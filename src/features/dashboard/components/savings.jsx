// savings.jsx

import { useNavigate, Link } from 'react-router-dom';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

import { Button } from '@/components/ui/button';

import { SavingsAccountCard } from '@/features/savings/components/SavingsAccountCard';

export function Savings({ isLoading, isError, savingsAccounts }) {
  if (isError) {
    return null;
  }

  const previewAccounts = (savingsAccounts ?? []).slice(0, 3);
  const hasMoreAccounts = (savingsAccounts ?? []).length > 3;

  return (
    <div className="mt-10 flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-2xl font-bold">Your Accounts</h3>
        {hasMoreAccounts && (
          <Button asChild variant="outline" size="sm">
            <Link to="/dashboard/savings">See more</Link>
          </Button>
        )}
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : !previewAccounts.length ? (
        <div className="rounded-xl border-2  border-border/70 bg-muted/10 px-4 py-5 text-sm text-muted-foreground">
          No savings accounts yet. Start by creating your first one from the
          overview above.
        </div>
      ) : (
        <ul>
          {previewAccounts.map((account) => (
            <li>
              <SavingsAccountCard key={account.id} account={account} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
