import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

function TransactionItem({ transaction }) {
  const isDeposit = transaction.type === 'DEPOSIT';

  return (
    <div className="block  hover:scale-110 transition-transform duration-300">
      <div className="flex items-center justify-between gap-3  py-3 ">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
            {isDeposit ? (
              <ArrowDownLeft className="size-4 text-green-600" />
            ) : (
              <ArrowUpRight className="size-4 text-red-600" />
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate">{isDeposit ? 'Deposit' : 'Withdrawal'}</p>

            <p className="truncate text-sm text-muted-foreground">
              {transaction.savingsAccount?.name || 'Savings Account'}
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
    </div>
  );
}

export default TransactionItem;
