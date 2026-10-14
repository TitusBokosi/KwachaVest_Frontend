import { SectionCards } from '@/features/dashboard/components/section-cards';
import { Savings } from './components/savings';
import { DashboardAccountsErrorState } from '@/features/dashboard/components/DashboardAccountsErrorState';
import { useDashboardOverview } from '@/features/dashboard/hooks/useDashboardOverview';

export default function DashboardHomePage() {
  const { totalBalance, savingsAccounts, isLoading, isError, refetch } =
    useDashboardOverview();

  if (isError) {
    return (
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          <DashboardAccountsErrorState onRetry={() => refetch?.()} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex  flex-col gap-4 py-4 md:gap-6 md:py-6">
          <SectionCards
            isLoading={isLoading}
            isError={isError}
            totalBalance={totalBalance}
            savingsAccounts={savingsAccounts}
            onRetry={() => refetch?.()}
          />

          <Savings
            isLoading={isLoading}
            isError={isError}
            savingsAccounts={savingsAccounts}
            onRetry={() => refetch?.()}
          />
        </div>
      </div>
    </div>
  );
}
