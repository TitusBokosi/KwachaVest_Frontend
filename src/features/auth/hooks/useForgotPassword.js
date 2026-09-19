import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { authApi } from '../api/authApi';

export function useForgotPassword() {
  return useMutation({
    mutationFn: authApi.forgotPassword,

    onSuccess: () => {
      toast.success('Password reset code sent');
    },

    onError: () => {
      // Handled globally by api-client.js
    },
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: authApi.resetPassword,

    onSuccess: () => {
      toast.success('Password reset successful');
    },

    onError: () => {
      // Handled globally by api-client.js
    },
  });
}

export function useVerifyResetOtp() {
  return useMutation({
    mutationFn: authApi.verifyResetOtp,
    onError: () => {
      // Handled globally by api-client.js
    },
  });
}
