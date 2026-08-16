import { useQuery } from '@tanstack/react-query';
import { savingsApi } from '../api/savingsApi';

export function useSavingsAccount(id) {
  return useQuery({
    queryKey: ['savings-account', id],

    queryFn: () => savingsApi.getSavingsAccount(id),

    enabled: Boolean(id),
  });
}
