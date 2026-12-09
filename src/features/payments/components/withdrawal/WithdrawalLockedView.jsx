import { Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BackButton } from '../shared/BackButton';
import { PageContainer } from '../shared/PageContainer';
import { StatusPanel } from '../shared/StatusPanel';

export function WithdrawalLockedView({ message, onBack }) {
  return (
    <PageContainer>
      <BackButton onClick={onBack} />
      <div className="mt-8 sm:mt-12">
        <StatusPanel
          icon={Clock}
          tone="warning"
          title="Withdrawal Not Available Yet"
          description={message}
        >
          <Button onClick={onBack} className="w-full">
            Back to Account
          </Button>
        </StatusPanel>
      </div>
    </PageContainer>
  );
}
