import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BackButton } from '../shared/BackButton';
import { PageContainer } from '../shared/PageContainer';
import { StatusPanel } from '../shared/StatusPanel';

export function DepositRestrictedView({ account, onBack }) {
  return (
    <PageContainer>
      <BackButton onClick={onBack} />
      <div className="mt-8 sm:mt-12">
        <StatusPanel
          icon={AlertTriangle}
          tone="danger"
          title="Deposit Restricted"
          description={
            <>
              Deposits are only allowed on ACTIVE savings accounts. This
              account is currently{' '}
              <span className="font-semibold text-destructive capitalize">
                {account.status.toLowerCase()}
              </span>
              .
            </>
          }
        >
          <Button onClick={onBack} className="w-full">
            Back to Account
          </Button>
        </StatusPanel>
      </div>
    </PageContainer>
  );
}
