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
    mutationFn: (id) => savingsApi.pauseSavings(id),

    onSuccess: refreshSavings,
  });

  const resume = useMutation({
    mutationFn: (id) => savingsApi.resumeSavings(id),

    onSuccess: refreshSavings,
  });

  const cancel = useMutation({
    mutationFn: (id) => savingsApi.cancelSavings(id),

    onSuccess: refreshSavings,
  });

  return {
    pause,
    resume,
    cancel,
  };
}
