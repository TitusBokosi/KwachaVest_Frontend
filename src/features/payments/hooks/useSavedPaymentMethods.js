import { useQuery } from '@tanstack/react-query';
import { getSavedPaymentMethods } from '../api/paymentsApi';

export function useSavedPaymentMethods() {
  return useQuery({
    queryKey: ['saved-payment-methods'],
    queryFn: getSavedPaymentMethods,
  });
}