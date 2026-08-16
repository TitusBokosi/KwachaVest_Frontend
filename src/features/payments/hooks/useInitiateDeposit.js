import { useMutation } from '@tanstack/react-query';
import { initiateMobileMoneyDeposit } from '../api/paymentsApi';

export function useInitiateDeposit() {
  return useMutation({
    mutationFn: initiateMobileMoneyDeposit,
  });
}