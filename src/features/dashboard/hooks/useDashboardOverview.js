import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { savingsApi } from '@/features/savings/api/savingsApi';

export function useDashboardOverview() {
  const {
    data: accounts = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['dashboard-savings-accounts'],
    queryFn: () => savingsApi.getAllSavingsAccounts(),
  });

  const overview = useMemo(() => {
    const totalBalance = accounts.reduce(
      (total, account) => total + Number(account.balance || 0),
      0,
    );

    const activeAccounts = accounts.filter(
      (account) => account.status === 'ACTIVE',
    ).length;

    const pausedAccounts = accounts.filter(
      (account) => account.status === 'PAUSED',
    ).length;

    const frozenAccounts = accounts.filter(
      (account) => account.status === 'FROZEN',
    ).length;

    const timeBasedAccounts = accounts.filter(
      (account) => account.type === 'TIME_BASED',
    ).length;

    const targetBasedAccounts = accounts.filter(
      (account) => account.type === 'TARGET_BASED',
    ).length;

    return {
      totalBalance,
      totalAccounts: accounts.length,
      activeAccounts,
      pausedAccounts,
      frozenAccounts,
      timeBasedAccounts,
      targetBasedAccounts,
      savingsAccounts: accounts,
    };
  }, [accounts]);

  return {
    ...overview,
    isLoading,
    isError,
    error,
    refetch,
  };
}
