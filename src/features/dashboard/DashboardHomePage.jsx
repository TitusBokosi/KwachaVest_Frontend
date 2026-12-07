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

function getTodayLabel() {
  return new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export default function DashboardHomePage() {
  const { totalBalance, savingsAccounts, isLoading, isError, refetch } =
    useDashboardOverview();
  const user = useAuthStore((state) => state.user);

  const fullName =
    [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'User';
  const displayName = user?.firstName || fullName;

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
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex min-w-0 flex-col gap-6 py-2 animate-in fade-in duration-500 motion-reduce:animate-none md:gap-8 md:py-6">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">{getTodayLabel()}</p>
              <h1 className="mt-1 break-words text-2xl font-bold tracking-tight sm:text-3xl">
                {greeting}, {displayName}
              </h1>
            </div>
          </header>

          <SectionCards
            isLoading={isLoading}
            isError={isError}
            totalBalance={totalBalance}
            savingsAccounts={savingsAccounts}
            onRetry={() => refetch?.()}
          />

          {/* Savings + activity */}
          <div className="grid min-w-0 gap-6 lg:gap-16 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
            <section className="min-w-0">
              <Savings
                isLoading={isLoading}
                isError={isError}
                savingsAccounts={savingsAccounts}
                onRetry={() => refetch?.()}
              />
            </section>

            <Activity />
          </div>
        </div>
      </div>
    </div>
  );
}
