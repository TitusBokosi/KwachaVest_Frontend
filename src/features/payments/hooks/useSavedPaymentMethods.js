import { useQuery } from '@tanstack/react-query';
import { getSavedPaymentMethods } from '../api/paymentsApi';

export function useSavedPaymentMethods(page = 1, pageSize = 20) {
  return useQuery({
    queryKey: ['saved-payment-methods', page, pageSize],
    queryFn: () => getSavedPaymentMethods({ page, pageSize }),
  });
}