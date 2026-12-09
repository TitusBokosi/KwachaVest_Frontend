import { Loader2 } from 'lucide-react';
import { PageContainer } from './PageContainer';

export function LoadingAccountView() {
  return (
    <PageContainer className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-muted-foreground">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-sm">Loading account...</p>
      </div>
    </PageContainer>
  );
}
