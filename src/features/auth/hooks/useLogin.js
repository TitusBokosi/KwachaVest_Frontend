import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { authApi } from '../api/authApi';
import { useAuthStore } from '../stores/authStore';
import { queryClient } from '@/lib/query-client';

export function useLogin() {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: authApi.login,

    onSuccess: (response) => {
      const { user, accessToken } = response.data;

      // clear any cached data from previous sessions then set auth
      try {
        queryClient.cancelQueries();
        queryClient.clear();
      } catch (_) {
        queryClient.removeQueries();
      }

      setAuth({ user, accessToken });

      toast.success('Login successful');
    },

    onError: () => {
      // handled globally by api-client.js
    },
  });
}

