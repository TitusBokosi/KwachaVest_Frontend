import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { authApi } from '@/features/auth/api/authApi';

export function useRegister() {
  return useMutation({
    mutationFn: authApi.register,

    onSuccess: () => {
      toast.success('Account created. Check your email for a verification code.');
    },

    onError: () => {},
  });
}
