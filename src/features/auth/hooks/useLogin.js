import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { authApi } from '../api/authApi';
import { useAuthStore } from '../stores/authStore';

export function useLogin() {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: authApi.login,

    onSuccess: (response) => {
      const { user, accessToken } = response.data;

      setAuth({
        user,
        accessToken,
      });

      toast.success('Login successful');
    },

    onError: () => {
      // handled globally by api-client.js
    },
  });
}

