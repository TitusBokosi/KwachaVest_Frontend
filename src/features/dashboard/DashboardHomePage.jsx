import { SectionCards } from '@/features/dashboard/components/section-cards';
import { Savings } from './components/savings';
import { Activity } from './components/activity';
import { DashboardAccountsErrorState } from '@/features/dashboard/components/DashboardAccountsErrorState';
import { useDashboardOverview } from '@/features/dashboard/hooks/useDashboardOverview';
import { useAuthStore } from '@/features/auth/stores/authStore';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}
export default function DashboardHomePage() {
  const { totalBalance, savingsAccounts, isLoading, isError, refetch } =
    useDashboardOverview();
  const user = useAuthStore((state) => state.user);
  const name =
    [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'User';

  const greeting = getGreeting();
  if (isError) {
    return (
      <div className="flex flex-1 items-center justify-center p-2">
        <div className="w-full max-w-2xl">
          <DashboardAccountsErrorState onRetry={() => refetch?.()} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col ">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex  flex-col gap-4 py-2 md:gap-6 md:py-6">
          <div className="flex flex-col md:flex-row justify-start items-start md:items-center md:gap-1 max-w-fit">
            <p className="w-full text-lg  font-bold">{greeting},</p>
            <p className="min-w-fit">{name}!</p>
          </div>
          <SectionCards
            isLoading={isLoading}
            isError={isError}
            totalBalance={totalBalance}
            savingsAccounts={savingsAccounts}
            onRetry={() => refetch?.()}
          />

          <div className=" lg:px-4  flex flex-col gap-16 lg:flex-row justify-between">
            <Savings
              isLoading={isLoading}
              isError={isError}
              savingsAccounts={savingsAccounts}
              onRetry={() => refetch?.()}
            />

            <div className="bg-muted w-full rounded-2xl lg-px-4 px-2">
              <Activity />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
