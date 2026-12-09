import { Loader2 } from 'lucide-react';
import { PageContainer } from '../shared/PageContainer';
import { StatusPanel } from '../shared/StatusPanel';

export function WithdrawalProcessingView({ transaction }) {
  return (
    <PageContainer className="min-h-[60vh] flex items-center justify-center">
      <StatusPanel
        icon={Loader2}
        tone="primary"
        title="Withdrawal Processing"
        description={
          <>
            We're processing your withdrawal of{' '}
            <span className="font-semibold text-foreground">
              MWK {Number(transaction?.amount ?? 0).toLocaleString()}
            </span>{' '}
            to{' '}
            <span className="font-semibold text-foreground break-all">
              {transaction?.payerPhoneNumber}
            </span>
            .
          </>
        }
      >
        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Waiting for confirmation...
        </div>
      </StatusPanel>
    </PageContainer>
  );
}
