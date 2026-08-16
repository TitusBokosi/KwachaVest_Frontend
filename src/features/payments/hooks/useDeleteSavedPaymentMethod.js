import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteSavedPaymentMethod } from '../api/paymentsApi';

export function useDeleteSavedPaymentMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSavedPaymentMethod,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['saved-payment-methods'],
      });
    },
  });
}