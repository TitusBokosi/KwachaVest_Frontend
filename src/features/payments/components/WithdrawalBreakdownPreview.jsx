import { Card, CardContent } from '@/components/ui/card';

export const EARLY_FLEXIBLE_WITHDRAWAL_PENALTY_PERCENTAGE = 5;

export function isEarlyWithdrawal(account) {
  if (account?.status === 'COMPLETED') {
    return false;
  }

  if (account?.type === 'TIME_BASED' && account.timeBasedDetails) {
    return new Date() < new Date(account.timeBasedDetails.maturityDate);
  }

  if (account?.type === 'TARGET_BASED' && account.targetBasedDetails) {
    return Number(account.balance) < Number(account.targetBasedDetails.target);
  }

  return false;
}

export function calculateWithdrawal(amount, account) {
  if (!amount || isNaN(amount) || amount <= 0) {
    return {
      requested: 0,
      isEarly: false,
      penaltyPercentage: 0,
      penaltyAmount: 0,
      payoutAmount: 0,
    };
  }

  const requested = Number(amount);
  const isEarly = isEarlyWithdrawal(account);

  const penaltyPercentage =
    isEarly && account?.withdrawalPolicy === 'FLEXIBLE'
      ? EARLY_FLEXIBLE_WITHDRAWAL_PENALTY_PERCENTAGE
      : 0;
  const penaltyAmount = Math.round(requested * (penaltyPercentage / 100) * 100) / 100;
  const payoutAmount = Math.round((requested - penaltyAmount) * 100) / 100;

  return {
    requested,
    isEarly,
    penaltyPercentage,
    penaltyAmount,
    payoutAmount,
  };
}

export function WithdrawalBreakdownPreview({ amount, account }) {
  const { requested, isEarly, penaltyPercentage, penaltyAmount, payoutAmount } =
    calculateWithdrawal(amount, account);

  if (requested <= 0) {
    return null;
  }

  return (
    <Card className="bg-muted/40 border-dashed">
      <CardContent className="pt-4 space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Requested Amount</span>
          <span className="font-medium">
            MWK{' '}
            {requested.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        {isEarly && penaltyPercentage > 0 ? (
          <>
            <div className="flex justify-between text-destructive">
              <span>Early Withdrawal Penalty ({penaltyPercentage}%)</span>
              <span>
                - MWK{' '}
                {penaltyAmount.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
            <div className="text-xs text-destructive/80 bg-destructive/10 p-2.5 rounded">
              You have not yet reached this account&apos;s{' '}
              {account.type === 'TIME_BASED' ? 'maturity date' : 'savings target'}.
              A {penaltyPercentage}% early-withdrawal penalty will be deducted.
            </div>
          </>
        ) : null}

        <div className="border-t pt-2 flex justify-between font-semibold text-base">
          <span>You'll Receive</span>
          <span className="text-primary">
            MWK{' '}
            {payoutAmount.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
