import { XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageContainer } from '../shared/PageContainer';
import { StatusPanel } from '../shared/StatusPanel';
import { TransactionDetail } from '../shared/TransactionDetail';

export function DepositFailureView({ transaction, onRetry, onBack }) {
  return (
    <PageContainer className="min-h-[60vh] flex items-center justify-center">
      <StatusPanel
        icon={XCircle}
        tone="danger"
        title="Deposit Failed"
        description="We couldn't process this deposit. Please try again later."
      >
        {transaction.id && (
          <div className="rounded-xl border border-border bg-background p-4 text-left mb-5">
            <TransactionDetail label="Transaction ID">
              <span className="font-mono text-xs break-all">
                {transaction.id}
              </span>
            </TransactionDetail>
          </div>
        )}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={onRetry} className="w-full sm:flex-1">
            Try Again
          </Button>
          <Button
            variant="outline"
            onClick={onBack}
            className="w-full sm:flex-1"
          >
            Cancel
          </Button>
        </div>
      </StatusPanel>
    </PageContainer>
  );
}
