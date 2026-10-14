import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { authApi } from '@/features/auth/api/authApi';
import { useAuthStore } from '@/features/auth/stores/authStore';

export function useRegister(onSuccessCallback) {
  return useMutation({
    mutationFn: authApi.register,

    onSuccess: (response) => {
      // Backend now returns quickly after creating DB row and scheduling
      // the OTP send. Show a generating message and navigate the UI.
      toast.success(
        response?.message ||
          response?.data?.message ||
          'Generating verification code',
      );
      onSuccessCallback?.(response?.data?.email || response?.email || '');
    },

    onError: () => {},
  });
}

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
