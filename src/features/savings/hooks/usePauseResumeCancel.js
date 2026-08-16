import { useMutation, useQueryClient } from '@tanstack/react-query';
import { savingsApi } from '../api/savingsApi';

export function usePauseResumeCancel() {
  const queryClient = useQueryClient();

  const refreshSavings = () => {
    queryClient.invalidateQueries({
      queryKey: ['savings-accounts'],
    });

    queryClient.invalidateQueries({
      queryKey: ['savings-account'],
    });
  };

  const pause = useMutation({
    mutationFn: (id) => savingsApi.pauseSavingsAccount(id),

    onSuccess: refreshSavings,
  });

  const resume = useMutation({
    mutationFn: (id) => savingsApi.resumeSavingsAccount(id),

    onSuccess: refreshSavings,
  });

  const cancel = useMutation({
    mutationFn: (id) => savingsApi.cancelSavingsAccount(id),

    onSuccess: refreshSavings,
  });

  return {
    pause,
    resume,
    cancel,
  };
}
