import { useQuery } from '@tanstack/react-query';
import { savingsApi } from '../api/savingsApi';

export function useSavingsAccounts(filters = {}) {
  return useQuery({
    queryKey: ['savings-accounts', filters],

    queryFn: () => savingsApi.getSavingsAccounts(filters),
  });
}
