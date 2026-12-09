import { Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageContainer } from '../shared/PageContainer';
import { StatusPanel } from '../shared/StatusPanel';

export function DepositTimeoutView({ onViewAccount, onViewTransactions }) {
  return (
    <PageContainer className="min-h-[60vh] flex items-center justify-center">
      <StatusPanel
        icon={Clock}
        tone="warning"
        title="Payment Still Processing"
        description="Your payment is taking longer than expected. We'll update your account once the transaction has been confirmed."
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={onViewAccount} className="w-full sm:flex-1">
            View Account
          </Button>
          <Button
            variant="outline"
            onClick={onViewTransactions}
            className="w-full sm:flex-1"
          >
            View Transactions
          </Button>
        </div>
      </StatusPanel>
    </PageContainer>
  );
}
