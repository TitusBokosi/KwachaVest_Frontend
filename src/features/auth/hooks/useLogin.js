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

export function useGoogleLogin() {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: async (idToken) => authApi.googleLogin(idToken),

    onSuccess: (response) => {
      const { user, accessToken } = response.data;

      setAuth({
        user,
        accessToken,
      });

      toast.success('Signed in with Google');
    },

    onError: () => {
      // handled globally by api-client.js
    },
  });
}
