import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageContainer } from '../shared/PageContainer';
import { StatusPanel } from '../shared/StatusPanel';
import { TransactionDetail } from '../shared/TransactionDetail';

export function WithdrawalSuccessView({
  transaction,
  account,
  breakdown,
  onViewAccount,
  onViewTransaction,
}) {
  const {
    requested,
    isEarly,
    penaltyPercentage,
    penaltyAmount,
    payoutAmount,
  } = breakdown;

  return (
    <PageContainer className="min-h-[60vh] flex items-center justify-center">
      <StatusPanel
        icon={CheckCircle2}
        tone="success"
        title="Withdrawal Successful!"
        description="Your funds have been sent successfully."
      >
        <div className="rounded-xl border border-border bg-background p-4 text-left">
          <TransactionDetail label="Account">{account.name}</TransactionDetail>
          <TransactionDetail label="Requested Amount">
            MWK{' '}
            {requested.toLocaleString(undefined, {
              minimumFractionDigits: 2,
            })}
          </TransactionDetail>
          {isEarly && penaltyPercentage > 0 && (
            <TransactionDetail
              label={`Penalty Applied (${penaltyPercentage}%)`}
              valueClassName="text-destructive"
            >
              - MWK{' '}
              {penaltyAmount.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}
            </TransactionDetail>
          )}
          <TransactionDetail
            label="Net Payout Sent"
            valueClassName="text-emerald-600 font-bold"
          >
            MWK{' '}
            {payoutAmount.toLocaleString(undefined, {
              minimumFractionDigits: 2,
            })}
          </TransactionDetail>
          <TransactionDetail label="Provider">
            {transaction.provider?.toLowerCase()}
          </TransactionDetail>
          <TransactionDetail label="Recipient Number">
            {transaction.payerPhoneNumber}
          </TransactionDetail>
          {transaction.id && (
            <TransactionDetail label="Transaction ID">
              <span className="font-mono text-xs break-all">
                {transaction.id}
              </span>
            </TransactionDetail>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={onViewAccount} className="w-full sm:flex-1">
            View Account
          </Button>
          {transaction.id && (
            <Button
              variant="outline"
              onClick={onViewTransaction}
              className="w-full sm:flex-1"
            >
              View Transaction
            </Button>
          )}
        </div>
      </StatusPanel>
    </PageContainer>
  );
}
