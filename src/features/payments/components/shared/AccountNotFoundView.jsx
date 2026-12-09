import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageContainer } from './PageContainer';
import { StatusPanel } from './StatusPanel';

export function AccountNotFoundView({ onBackToSavings }) {
  return (
    <PageContainer className="min-h-[60vh] flex items-center justify-center">
      <StatusPanel
        icon={AlertTriangle}
        tone="danger"
        title="Account Not Found"
        description="The requested savings account does not exist or you do not have permission to view it."
      >
        <Button onClick={onBackToSavings} className="w-full">
          Back to Savings
        </Button>
      </StatusPanel>
    </PageContainer>
  );
}
