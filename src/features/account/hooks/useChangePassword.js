import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { accountApi } from '../api/accountApi';

export function useChangePassword() {
  return useMutation({
    mutationFn: accountApi.changePassword,

    onSuccess: () => {
      toast.success('Password updated successfully');
    },
  });
}

export function useRequestPasswordChangeOtp() {
  return useMutation({
    mutationFn: accountApi.requestPasswordChangeOtp,

    onSuccess: () => {
      toast.success('A verification code has been sent to your email.');
    },
  });
}
