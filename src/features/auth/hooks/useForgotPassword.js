import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { authApi } from '../api/authApi';

export function useForgotPassword() {
  return useMutation({
    mutationFn: authApi.forgotPassword,

    onSuccess: () => {
      toast.success(
        'If an account exists for that email, a reset code will be sent.',
      );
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

export function useVerifyPasswordResetOtp() {
  return useMutation({
    mutationFn: authApi.verifyPasswordResetOtp,

    onSuccess: () => {
      toast.success('Code verified. You can now set a new password.');
    },
  });
}
