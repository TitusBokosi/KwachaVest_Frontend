import { useMutation, useQueryClient } from '@tanstack/react-query';
import { savingsApi } from '../api/savingsApi';

export function useCreateSavings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ type, data }) => {
      if (type === 'TIME_BASED') {
        return savingsApi.createTimeBasedSavings(data);
      }

      if (type === 'TARGET_BASED') {
        return savingsApi.createTargetBasedSavings(data);
      }

      throw new Error('Invalid savings type');
    },

    onSuccess: () => {
      // Refresh dashboard + savings list
      queryClient.invalidateQueries({
        queryKey: ['savings-accounts'],
      });
    },
  });
}
