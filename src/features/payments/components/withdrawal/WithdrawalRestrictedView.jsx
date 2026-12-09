import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BackButton } from '../shared/BackButton';
import { PageContainer } from '../shared/PageContainer';
import { StatusPanel } from '../shared/StatusPanel';

export function WithdrawalRestrictedView({ account, onBack }) {
  return (
    <PageContainer>
      <BackButton onClick={onBack} />
      <div className="mt-8 sm:mt-12">
        <StatusPanel
          icon={AlertTriangle}
          tone="danger"
          title="Withdrawal Restricted"
          description={
            account.status === 'FROZEN'
              ? 'This savings account has been frozen by an administrator. Withdrawals are currently restricted.'
              : 'This savings account has already been cancelled. Withdrawals are not allowed.'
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
