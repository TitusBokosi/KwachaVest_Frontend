import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { authApi } from '@/features/auth/api/authApi';
import { useAuthStore } from '@/features/auth/stores/authStore';

export function useVerifySignupOtp() {
  return useMutation({
    mutationFn: authApi.verifySignupOtp,
    onSuccess: (response) => {
      const { accessToken, user } = response?.data ?? {};
      if (accessToken && user) {
        useAuthStore.getState().setAuth({ user, accessToken });
      }
      toast.success(response?.message || 'Email verified successfully');
    },
    onError: () => {},
  });
}
