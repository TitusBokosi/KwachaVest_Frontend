import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

import { authApi } from '../api/authApi';
import { useAuthStore } from '../stores/authStore';
import { queryClient } from '@/lib/query-client';

export function useLogout() {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.logout,

    onSettled: () => {
      // clear auth state and React Query cache to avoid showing previous user's data
      clearAuth();
      try {
        queryClient.cancelQueries();
        queryClient.clear();
      } catch (_) {
        // ignore if clear isn't available for some versions
        queryClient.removeQueries();
      }
      navigate('/auth/login', { replace: true });
      toast.success('Logged out successfully');
    },
  });
}
