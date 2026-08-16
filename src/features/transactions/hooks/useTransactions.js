import { useQuery } from '@tanstack/react-query';
import {
  getMyTransactions,
  getMyTransactionById,
} from "@/features/transactions/api/transactionsApi"

export function useTransactions(params = {}) {
  return useQuery({
    queryKey: ['transactions', params],
    queryFn: () => getMyTransactions(params),
    placeholderData: (previousData) => previousData,
  });
}
export function useTransaction(id) {
  return useQuery({
    queryKey: ['transaction', id],
    queryFn: () => getMyTransactionById(id),
    enabled: Boolean(id),
  });
}