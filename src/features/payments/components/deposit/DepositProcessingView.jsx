import { Loader2 } from 'lucide-react';
import { PageContainer } from '../shared/PageContainer';
import { StatusPanel } from '../shared/StatusPanel';

export function DepositProcessingView({ transaction }) {
  return (
    <PageContainer className="min-h-[60vh] flex items-center justify-center">
      <StatusPanel
        icon={Loader2}
        tone="primary"
        title="Deposit Processing"
        description={
          <>
            We've sent a payment prompt to{' '}
            <span className="font-semibold text-foreground break-all">
              {transaction?.payerPhoneNumber}
            </span>
            . Approve the payment on your phone to complete this deposit.
          </>
        }
      >
        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Waiting for payment confirmation...
        </div>
      </StatusPanel>
    </PageContainer>
  );
}
