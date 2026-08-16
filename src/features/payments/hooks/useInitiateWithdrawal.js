import { useMutation } from '@tanstack/react-query';
import { initiateMobileMoneyWithdrawal } from '../api/paymentsApi';

export function useInitiateWithdrawal() {
  return useMutation({
    mutationFn: initiateMobileMoneyWithdrawal,
  });
}