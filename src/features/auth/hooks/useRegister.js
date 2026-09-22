import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { authApi } from '../api/authApi';

export function useRegister(onSuccessCallback) {
  return useMutation({
    mutationFn: authApi.register,

    onSuccess: (response) => {
      toast.success(response?.data?.message || 'Verification code sent');
      onSuccessCallback?.(response?.data?.email || '');
    },

    onError: () => {},
  });
}

export function useVerifySignupOtp() {
  return useMutation({
    mutationFn: authApi.verifySignupOtp,
    onSuccess: (response) => {
      toast.success(response?.message || 'Email verified successfully');
    },
    onError: () => {},
  });
}
