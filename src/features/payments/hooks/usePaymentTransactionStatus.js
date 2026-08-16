import { useQuery } from '@tanstack/react-query';
import { getPaymentTransactionStatus } from '../api/paymentsApi';

export function usePaymentTransactionStatus(transactionId, enabled = false) {
  return useQuery({
    queryKey: ['payment-transaction', transactionId],

    queryFn: () => getPaymentTransactionStatus(transactionId),

    enabled: Boolean(transactionId) && enabled,

    refetchInterval: (query) => {
      // In case the response is wrapped inside { data: transaction }
      const transaction = query.state.data?.data ?? query.state.data;

      if (!transaction) {
        return 3000;
      }

      if (
        transaction.status === 'SUCCESS' ||
        transaction.status === 'FAILED'
      ) {
        return false;
      }

      return 3000;
    },

    refetchIntervalInBackground: true,
  });
}