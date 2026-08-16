import { useQuery } from '@tanstack/react-query';
import { getMobileMoneyOperators } from '../api/paymentsApi';

export function useMobileMoneyOperators() {
  return useQuery({
    queryKey: ['mobile-money-operators'],
    queryFn: getMobileMoneyOperators,
  });
}
